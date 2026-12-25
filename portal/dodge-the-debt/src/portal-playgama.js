// the Playgama side of the game: saving, pausing, sound setting, ads and progress messages, through the Playgama Bridge.
// Without the Bridge the game still plays, but nothing is saved: Playgama does not allow other storage.
const bridge = window.bridge, KEYS = ['dodge_the_debt'], wait = ms => new Promise(r => setTimeout(r, ms)), attempt = f => { try { return f(); } catch (e) { return undefined; } };
let ok = false, saved = {}, playing = false;
try { ok = !!bridge && await Promise.race([bridge.initialize().then(() => true), wait(15000)]) === true; if (ok) { const v = await Promise.race([bridge.storage.get(KEYS), wait(5000)]); KEYS.forEach((k, i) => saved[k] = v?.[i] ?? null); } } catch (e) { console.warn('Playgama Bridge not available', e); }
const send = m => ok && attempt(() => bridge.platform.sendMessage(m)?.catch?.(() => { })), E = ok ? bridge.EVENT_NAME : {};
const watch = (part, name, f) => { if (ok) attempt(() => bridge[part].on(name, f)); };

export const portal = {
  on: ok,
  get touch() { return ok ? bridge.device.type === 'mobile' || bridge.device.type === 'tablet' : undefined; },
  read(key) { const v = saved[key]; return v && typeof v === 'object' ? JSON.stringify(v) : v; },
  write(key, value) { saved[key] = value; if (ok) attempt(() => bridge.storage.set(key, value)?.catch?.(() => { })); },
  progress(p) { if (ok) attempt(() => bridge.setGameLoadingProgress?.(Math.round(p))); },
  loading(on) { clearInterval(this.poll); if (on) this.poll = setInterval(() => this.progress(Math.min(99, parseFloat(document.getElementById('bar').style.width) || 0)), 200); else { this.progress(100); send('game_ready'); } },
  play(on) { if (on === playing) return; playing = on; send(on ? 'gameplay_started' : 'gameplay_stopped'); },
  level(what) { send('level_' + what); },                    // started, completed or failed
  cheer() { send('player_got_achievement'); },
  onMute(f) { if (!ok) return; f(bridge.platform.isAudioEnabled === false); watch('platform', E.AUDIO_STATE_CHANGED, on => f(!on)); },
  onPause(f) { watch('platform', E.PAUSE_STATE_CHANGED, f); },
  get ads() { return ok && !!attempt(() => bridge.advertisement.isRewardedSupported); },
  // resolves true only when the player earned the reward, or the ordinary ad was shown to the end
  ad(kind, quiet) {
    const reward = kind === 'rewarded', a = ok && bridge.advertisement; if (!a || !attempt(() => reward ? a.isRewardedSupported : a.isInterstitialSupported)) return Promise.resolve(false);
    return new Promise(done => {
      const name = reward ? E.REWARDED_STATE_CHANGED : E.INTERSTITIAL_STATE_CHANGED; let won = false, over = false, late;
      const end = v => { if (over) return; over = true; clearTimeout(late); attempt(() => a.off(name, hear)); quiet(false); done(v); };
      const hear = s => { if (s === 'opened') { clearTimeout(late); quiet(true); } else if (s === 'rewarded') won = true; else if (s === 'closed') end(reward ? won : true); else if (s === 'failed') end(false); };
      late = setTimeout(() => end(false), 20000);              // never leave the player waiting for an ad that does not come
      a.on(name, hear); try { reward ? a.showRewarded('second_chance') : a.showInterstitial('run_again'); } catch (e) { end(false); }
    });
  },
};
