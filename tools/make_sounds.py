"""Generates the four built-in reminder sounds as WAV files (stdlib only).
Usage: python3 make_sounds.py <output_dir>   (use android/app/src/main/res/raw)"""
import math, os, struct, sys, wave

SR = 44100
SOUNDS = {
    # name: (total seconds, [(freq, start, duration, wave, volume), ...])
    "masir_bell": (2.2, [(f, t, d, "sine", v) for t in (0, .7)
                         for (f, d, v) in ((880, 1.2, .5), (1760, .8, .2), (2640, .4, .08))]),
    "masir_chime": (1.9, [(f, i * .28, 1, "tri", .4) for i, f in enumerate((523.25, 659.25, 783.99, 1046.5))]),
    "masir_soft": (2.6, [(392, 0, 2.2, "sine", .45), (494, .15, 2.2, "sine", .3), (587.33, .3, 2.2, "sine", .25)]),
    "masir_drop": (1.4, [(1200, 0, .25, "sine", .5), (800, .08, .35, "sine", .35),
                         (1200, .9, .25, "sine", .4), (800, .98, .35, "sine", .3)]),
}


def render(total, parts):
    n = int(SR * total)
    buf = [0.0] * n
    for f, t0, d, kind, v in parts:
        s = int(t0 * SR)
        for k in range(int(d * SR)):
            if s + k >= n:
                break
            t = k / SR
            env = min(1.0, t / 0.02) * math.exp(-5 * t / d)
            ph = 2 * math.pi * f * t
            x = math.sin(ph) if kind == "sine" else 2 / math.pi * math.asin(math.sin(ph))
            buf[s + k] += x * v * env
    peak = max(1e-9, max(abs(x) for x in buf))
    return [x * 0.85 / peak for x in buf]


def main(out):
    os.makedirs(out, exist_ok=True)
    for name, (total, parts) in SOUNDS.items():
        data = render(total, parts)
        with wave.open(os.path.join(out, name + ".wav"), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, x)) * 32767)) for x in data))
        print("wrote", name + ".wav")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "raw")
