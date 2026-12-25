// the game site around the game: saving, pausing, sound setting and ads.
// Everything falls back to plain browser behaviour when the CrazyGames SDK is not there.
const wait = ms => new Promise(r => setTimeout(r, ms));
let sdk = null;
try {
  const S = window.CrazyGames?.SDK;
  if (S && await Promise.race([S.init().then(() => true), wait(5000)]) && S.environment !== 'disabled') sdk = S;
} catch (e) { console.warn('Game site not available, playing on its own', e); }

const attempt = f => { try { return f(); } catch (e) { return undefined; } };
let playing = false;

export const portal = {
  on: !!sdk,
  read(key) { return attempt(() => sdk?.data.getItem(key)) ?? attempt(() => localStorage.getItem(key)); },
  write(key, value) { attempt(() => sdk?.data.setItem(key, value)); attempt(() => localStorage.setItem(key, value)); },
  loading(on) { attempt(() => on ? sdk?.game.loadingStart() : sdk?.game.loadingStop()); },
  play(on) { if (on === playing) return; playing = on; attempt(() => on ? sdk?.game.gameplayStart() : sdk?.game.gameplayStop()); },
  cheer() { attempt(() => sdk?.game.happytime()); },
  touch: undefined, level() { }, onPause() { },            // CrazyGames has nothing for these
  // calls back at once and again whenever the player changes the site's own mute switch
  onMute(f) { attempt(() => { if (!sdk) return; f(!!sdk.game.settings?.muteAudio); sdk.game.addSettingsChangeListener(s => f(!!s.muteAudio)); }); },
  // the first release on CrazyGames runs without ads, so the ad build is separate
  ads: ADS && !!sdk,
  // resolves true only when the ad played to the end
  ad(kind, quiet) {
    if (!this.ads) return Promise.resolve(false);
    return new Promise(done => {
      let started = false; const end = ok => { if (started) quiet(false); done(ok); };
      try { sdk.ad.requestAd(kind, { adStarted: () => { started = true; quiet(true); }, adFinished: () => end(true), adError: () => end(false) }); } catch (e) { end(false); }
    });
  },
};
