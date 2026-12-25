#!/usr/bin/env python3
"""Writes the music and effect files for editions that need real audio files.
usage: make_sound.py <output folder>. Needs fluidsynth, ffmpeg, mido, numpy and the Fluid R3 sound bank."""
import os, subprocess, sys, tempfile, wave
import mido
import numpy as np

SF = os.environ.get('SOUNDFONT', '/usr/share/sounds/sf2/FluidR3_GM.sf2')
SR, TPB, EDGE = 44100, 480, .1          # EDGE: spare music at both ends of a loop, see LOOPS in sound-files.js
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
tmp = tempfile.mkdtemp()


def play(name, notes, programs, bpm, seconds, reverb=.35, gain=.55):
    """notes: (beat, length in beats, channel, pitch, velocity). Returns stereo samples."""
    mid = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); mid.tracks.append(tr)
    tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(bpm)))
    for ch, (prog, vol, pan, rev) in programs.items():
        if ch != 9: tr.append(mido.Message('program_change', channel=ch, program=prog))
        for cc, v in ((7, vol), (10, pan), (91, rev)): tr.append(mido.Message('control_change', channel=ch, control=cc, value=v))
    ev = []
    for b, l, ch, p, v in notes:
        ev.append((round(b * TPB), 1, ch, p, v)); ev.append((round((b + l) * TPB), 0, ch, p, 0))
    now = 0
    for t, on, ch, p, v in sorted(ev):
        tr.append(mido.Message('note_on' if on else 'note_off', channel=ch, note=p, velocity=v, time=t - now)); now = t
    m, w = f'{tmp}/{name}.mid', f'{tmp}/{name}.wav'; mid.save(m)
    subprocess.run(['fluidsynth', '-niq', '-r', str(SR), '-g', str(gain), '-o', 'synth.reverb.active=1', '-o', f'synth.reverb.level={reverb}', '-F', w, SF, m], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    f = wave.open(w); a = np.frombuffer(f.readframes(f.getnframes()), np.int16).reshape(-1, 2).astype(np.float32) / 32768
    n = round(seconds * SR); return a[:n] if len(a) >= n else np.pad(a, ((0, n - len(a)), (0, 0)))


def save(name, a, peak, rate, mono=False):
    a = a * (peak / max(1e-6, np.abs(a).max())); w = f'{tmp}/{name}_out.wav'
    with wave.open(w, 'wb') as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((a * 32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, *(['-ac', '1'] if mono else []), '-b:a', rate, f'{out}/{name}.mp3'], check=True)


# ---------------------------------------------------------------- music: 32 bars that repeat without a gap
MIN, MAJ, SUS = (0, 3, 7), (0, 4, 7), (0, 5, 7)

def song(name, bpm, chords, lead, programs, soft):
    """chords: (root, shape) for each pair of bars; lead: eight-bar tune as (beat, length, pitch), one per half."""
    r = np.random.default_rng(3); one = []; put = lambda b, l, ch, p, v: one.append((b, l * .96, ch, p, int(np.clip(v + r.integers(-6, 7), 1, 127))))
    for bar in range(32):
        root, sh = chords[(bar // 2) % len(chords)]; b0 = bar * 4; part = bar // 8            # part 0 light, 1 and 3 full, 2 breaks down
        for e in range(8):                                                                    # bass in eighths
            if soft and e in (1, 4, 7): continue
            put(b0 + e * .5, .42 if not soft else .7, 0, root - 12 + (12 if e in (3, 6) else 0), 96 if e % 4 == 0 else 80)
        for n in (0, *sh): put(b0, 3.9, 1, root + 12 + n, 58)                                # warm chords
        run = [sh[0], sh[2], 12 + sh[0], 12 + sh[1], 12 + sh[2], 12 + sh[1], 12 + sh[0], sh[2]]
        for s in range(16 if not soft else 8):                                                # plucked pattern
            if part == 0 and not soft and s % 2: continue
            st = .25 if not soft else .5; put(b0 + s * st, st, 2, root + 12 + run[s % 8], 66 if s % 4 else 80)
        if part in (1, 3):
            for b, l, p in lead[part // 2]:
                if int(b // 4) == bar % 8: put(b0 + b % 4, l, 3, p, 88)
        if part == 2 and bar % 2 == 0:
            for i, n in enumerate((sh[0], sh[1], sh[2], 12)): put(b0 + i * .75, 1.4, 4, root + 24 + n, 62)
        kick = (0, 1.5, 2, 2.5) if not soft else (0, 2.5); full = part != 2 or bar % 8 > 3
        for b in kick:
            if full: put(b0 + b, .2, 9, 36, 104 if not soft else 84)
        for b in (1, 3):
            if full: put(b0 + b, .2, 9, 38 if not soft else 37, 92 if not soft else 66)
        for s in range(8): put(b0 + s * .5, .1, 9, 46 if s % 4 == 3 and not soft else 42, 62 if s % 2 else 48)
        if soft:
            for s in range(16): put(b0 + s * .25, .1, 9, 70, 34 if s % 4 else 48)
        if bar % 8 == 0: put(b0, 1, 9, 49, 70 if not soft else 46)
        if bar % 8 == 7:
            for i, p in enumerate((45, 45, 43, 41)): put(b0 + 3 + i * .25, .2, 9, p, 80 if not soft else 56)
    beats = 128; length = beats * 60 / bpm                                                    # play it twice and keep the second time, so the echoes carry over
    a = play(name, one + [(b + beats, l, c, p, v) for b, l, c, p, v in one] + [(b + 2 * beats, l, c, p, v) for b, l, c, p, v in one if b < 4], programs, bpm, 2 * length + 1, .45)
    i = round((length - EDGE) * SR); n = round((length + 2 * EDGE) * SR); a = a[i:i + n].copy()
    e = round(EDGE * SR); w = np.linspace(0, 1, e)[:, None]; a[n - 2 * e:n - e] = a[n - 2 * e:n - e] * np.cos(w * np.pi / 2) + a[:e] * np.sin(w * np.pi / 2)    # melt the end into the start, so the join is silent
    a[n - e:] = a[e:2 * e]; save(name, a, .8, '112k'); print(name, 'loop', EDGE, 'to', round(EDGE + length, 6))


# city: driving night music in A minor
song('city', 116, [(45, MIN), (41, MAJ), (48, MAJ), (43, MAJ)],
     [[(0, 1.5, 76), (1.5, .5, 74), (2, 2, 72), (4, 1, 69), (5, 1, 72), (6, 2, 74), (8, 1.5, 72), (9.5, .5, 71), (10, 2, 69), (12, 1, 65), (13, 1, 69), (14, 2, 72),
       (16, 1.5, 76), (17.5, .5, 79), (18, 2, 76), (20, 1, 74), (21, 1, 72), (22, 2, 67), (24, 1.5, 71), (25.5, .5, 74), (26, 2, 79), (28, 1, 74), (29, 1, 71), (30, 1.5, 74)],
      [(0, .5, 81), (.5, .5, 79), (1, 1, 76), (2, 2, 81), (4, .5, 84), (4.5, .5, 81), (5, 1, 79), (6, 2, 76), (8, .5, 81), (8.5, .5, 79), (9, 1, 77), (10, 2, 81), (12, 1, 84), (13, 1, 81), (14, 2, 77),
       (16, .5, 79), (16.5, .5, 76), (17, 1, 72), (18, 2, 79), (20, 1, 84), (21, 1, 79), (22, 2, 76), (24, .5, 79), (24.5, .5, 74), (25, 1, 71), (26, 2, 79), (28, 1, 83), (29, 1, 81), (30, 1.5, 79)]],
     {0: (38, 104, 64, 8), 1: (89, 70, 64, 70), 2: (28, 66, 84, 50), 3: (81, 62, 58, 60), 4: (11, 84, 44, 80), 9: (0, 100, 64, 24)}, False)
# reef: calm and floating, in D major
song('sea', 100, [(50, MAJ), (47, MIN), (43, MAJ), (45, SUS)],
     [[(0, 3, 78), (3, 1, 76), (4, 3, 74), (8, 3, 76), (11, 1, 74), (12, 3, 71), (16, 3, 74), (19, 1, 79), (20, 3, 74), (24, 3, 76), (27, 1, 74), (28, 3.5, 69)],
      [(0, 1.5, 81), (1.5, .5, 79), (2, 2, 78), (4, 3, 74), (8, 1.5, 78), (9.5, .5, 76), (10, 2, 74), (12, 3, 71), (16, 1.5, 83), (17.5, .5, 81), (18, 2, 79), (20, 3, 74), (24, 1.5, 81), (25.5, .5, 79), (26, 2, 76), (28, 3.5, 74)]],
     {0: (33, 92, 64, 20), 1: (91, 84, 64, 90), 2: (46, 78, 84, 80), 3: (75, 74, 54, 90), 4: (12, 88, 44, 90), 9: (0, 78, 64, 40)}, True)

# ---------------------------------------------------------------- effects, from recorded instruments plus filtered noise
rng = np.random.default_rng(9)

def shot(name, notes, prog, sec, peak=.8, extra=None, reverb=.2, fade=.08):
    """notes in seconds: (start, length, pitch, velocity[, channel]); channel 9 is the drum kit."""
    a = play(name, [(n[0] + .01, n[1], n[4] if len(n) > 4 else 0, n[2], n[3]) for n in notes], {0: (prog, 110, 64, 30), 9: (0, 110, 64, 20)}, 60, sec, reverb) if notes else np.zeros((round(sec * SR), 2), np.float32)
    a = a / max(1e-6, np.abs(a).max())
    if extra is not None: a[:len(extra)] += extra[:len(a), None]
    k = np.abs(a).max(1); first = max(0, int(np.argmax(k > .02)) - 60); a = a[first:]; n = int(fade * SR); a[-n:] *= np.linspace(1, 0, n)[:, None]; save(name, a, peak, '96k', True)

def whoosh(sec, f1, f2, vol, attack=.2):
    n = round(sec * SR); x = rng.standard_normal(n); t = np.linspace(0, 1, n); f = f1 * (f2 / f1) ** t; lo = bp = 0.; y = np.empty(n); k = 2 * np.sin(np.pi * np.minimum(f, 7000) / SR)
    for i in range(n): lo += k[i] * bp; hi = x[i] - lo - .9 * bp; bp += k[i] * hi; y[i] = bp
    e = np.minimum(t / attack, 1) * (1 - np.maximum(0, t - attack) / (1 - attack)) ** 1.6; y *= e; return (y / np.abs(y).max() * vol).astype(np.float32)

for i, n in enumerate((0, 2, 4, 7, 9, 12, 14, 16)): shot(f'coin{i}', [(0, .07, 79 + n, 100), (.06, .5, 84 + n, 112)], 9, .55, .5)
shot('jump', [(0, .05, 69, 80), (.04, .05, 74, 90), (.08, .2, 81, 95)], 12, .4, .5, whoosh(.25, 700, 2600, .5))
shot('hover', [], 0, .45, .42, whoosh(.45, 500, 1100, .8, .3)); shot('slide', [], 0, .5, .45, whoosh(.5, 2600, 420, .8, .12)); shot('lane', [], 0, .16, .22, whoosh(.16, 1500, 3200, .8))
shot('land', [(0, .2, 41, 100, 9)], 0, .3, .5); shot('step0', [(0, .05, 64, 60, 9)], 0, .1, .14, whoosh(.05, 3000, 2000, .3), 0, .03); shot('step1', [(0, .05, 63, 60, 9)], 0, .1, .14, whoosh(.05, 3400, 2200, .3), 0, .03)
shot('crash', [(0, .8, 49, 118, 9), (0, .4, 36, 127, 9), (.03, .4, 41, 120, 9), (.12, .4, 43, 90, 9), (0, .5, 33, 110)], 47, 1.5, .9, whoosh(.6, 1500, 200, .5, .03), .3, .4)
shot('save', [(i * .06, .5, n, 100) for i, n in enumerate((67, 71, 74, 79))], 11, 1., .65, whoosh(.3, 800, 3000, .3)); shot('power', [(i * .06, .4, n, 104) for i, n in enumerate((72, 76, 79, 84, 88))], 14 - 3, .9, .6)
shot('win', [(t, .4 if t < 1 else .9, n + k, 100) for t, n in ((0, 72), (.12, 76), (.24, 79), (.36, 84), (.6, 79), (.72, 84), (.84, 88)) for k in (0, -12)], 61, 1.8, .7, None, .4, .5)
shot('horn', [(0, .4, 55, 110), (0, .4, 59, 110)], 56, .6, .5); shot('click', [(0, .08, 84, 90)], 115, .15, .4, None, 0, .04)
for name, f, peak in (('rain', (900, 7000), .22), ('water', (40, 420), .4)):                  # background, joined end to end
    n = 6 * SR; m = n + SR // 2; s = np.fft.rfft(rng.standard_normal((m, 2)), axis=0); q = np.fft.rfftfreq(m, 1 / SR)[:, None]; s *= 1 / (1 + (f[0] / np.maximum(q, 1)) ** 2) / (1 + (q / f[1]) ** 4); a = np.fft.irfft(s, m, axis=0)
    if name == 'water': a *= 1 + .3 * np.sin(2 * np.pi * np.arange(m) / n * 2)[:, None]
    e = round(EDGE * SR); loop = a[:n + 2 * e]; w = np.linspace(0, 1, e)[:, None]; loop[e:2 * e] = loop[e:2 * e] * np.sqrt(w) + loop[n + e:n + 2 * e] * np.sqrt(1 - w); loop[n + e:] = loop[e:2 * e]; loop[:e] = loop[n:n + e]; save(name, loop.astype(np.float32), peak, '64k')
