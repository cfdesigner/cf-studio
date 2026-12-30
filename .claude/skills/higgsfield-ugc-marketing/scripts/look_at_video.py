#!/usr/bin/env python3
"""Turn a video into pictures the agents can look at, and find the places where the picture jumps.

  python3 look_at_video.py video.mp4 outdir      (needs ffmpeg and ffprobe)

Makes: the first 3 seconds, the whole video in small steps, both sides of each sharp change, report.json
"""
import json, math, os, re, subprocess, sys
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
run = lambda *c, **k: subprocess.run(c, capture_output=True, **{"text": True, **k})
info = json.loads(run("ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height", "-of", "json", src).stdout)
dur = float(info["format"]["duration"]); v = next(s for s in info["streams"] if s["codec_type"] == "video")
audio = any(s["codec_type"] == "audio" for s in info["streams"])
files = {}
def sheet(name, vf, cols, rows, what):
    run("ffmpeg", "-v", "error", "-y", "-i", src, "-vf", f"{vf},tile={cols}x{rows}:padding=6:color=white", "-frames:v", "1", "-q:v", "3", os.path.join(out, name)); files[name] = what
sheet("1_first_3_seconds.jpg", "trim=0:3,fps=4,scale=300:-2", 6, 2, "12 pictures, one every 0.25 s from 0:00")
fps = 2 if dur <= 32 else 1; step = 15 / fps
for k in range(math.ceil((dur - .05) / step)):
    a, b = k * step, min((k + 1) * step, dur)
    sheet(f"2_part_{k+1}.jpg", f"trim={a}:{b},setpts=PTS-STARTPTS,fps={fps},scale=340:-2", 5, 3, f"{a:g} to {b:.1f} s, one picture every {1/fps:g} s, left to right, top to bottom")

W, H = 108, 192  # small grey pictures are enough to compare framing
def grey(t): return run("ffmpeg", "-v", "error", "-ss", f"{max(0, t):.3f}", "-i", src, "-frames:v", "1", "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-", text=False).stdout
def match(p, q):
    n = len(p)
    if n < 200: return 0
    a, b = sum(p) / n, sum(q) / n; d = (sum((x - a) ** 2 for x in p) * sum((y - b) ** 2 for y in q)) ** .5
    return sum((x - a) * (y - b) for x, y in zip(p, q)) / d if d else 0
pts = [(x, y) for y in range(4, H - 4, 5) for x in range(4, W - 4, 5)]
def enlarged(small, big):
    """Is `big` the same picture as `small`, only enlarged? -> (how much, match, match without enlarging)"""
    if len(small) < W * H or len(big) < W * H: return 1, 0, 0
    def m(s, dx, dy):
        p, q = [], []
        for x, y in pts:
            u, w = int(W / 2 + (x - W / 2) / s + dx + .5), int(H / 2 + (y - H / 2) / s + dy + .5)
            if 0 <= u < W and 0 <= w < H: p.append(small[w * W + u]); q.append(big[y * W + x])
        return match(p, q)
    same = max(m(1, dx, dy) for dx in (-3, 0, 3) for dy in (-3, 0, 3))
    best = max((m(1 + i / 100, dx, dy), 1 + i / 100) for i in range(7, 61, 3) for dx in range(-9, 10, 3) for dy in range(-18, 19, 3))
    return best[1], best[0], same
log = run("ffmpeg", "-i", src, "-vf", "select='gt(scene,0.12)',showinfo", "-an", "-f", "null", "-").stderr
cuts = [round(float(t), 2) for t in re.findall(r"pts_time:([\d.]+)", log)]
cuts = [t for i, t in enumerate(cuts) if i == 0 or t - cuts[i-1] > .25][:24]
changes = []
for t in cuts:
    a, b = grey(t - .08), grey(t + .08); kind = "cut to another shot, or a fast movement"
    for x, y, word in ((a, b, "closer"), (b, a, "back")):
        s, good, same = enlarged(x, y)
        if good >= .88 and good - same >= .15: kind = f"DIGITAL ZOOM: the same picture jumps {word}, about {s:.2f}x"
    changes.append(dict(second=t, what=kind))
for i in range(0, len(cuts), 3):
    q = [x for t in cuts[i:i+3] for x in (max(0, t - .08), min(dur - .05, t + .08))]; cmd = ["ffmpeg", "-v", "error", "-y"]
    for x in q: cmd += ["-ss", f"{x:.2f}", "-i", src]
    fc = ";".join(f"[{j}:v]trim=end_frame=1,scale=340:-2,setsar=1[a{j}]" for j in range(len(q))) + ";" + "".join(f"[a{j}]" for j in range(len(q))) + f"hstack=inputs={len(q)}[o]"
    f = f"3_changes_{i//3+1}.jpg"; run(*cmd, "-filter_complex", fc, "-map", "[o]", "-frames:v", "1", "-q:v", "3", os.path.join(out, f))
    files[f] = "pairs, just before and just after: " + ", ".join(f"{t:g} s" for t in cuts[i:i+3])
sil = run("ffmpeg", "-i", src, "-af", "silencedetect=n=-35dB:d=0.6", "-vn", "-f", "null", "-").stderr if audio else ""
quiet = [f"{float(a):.1f} to {float(b):.1f}" for a, b in zip(re.findall(r"silence_start: ([\d.]+)", sil), re.findall(r"silence_end: ([\d.]+)", sil))]
rep = dict(seconds=round(dur, 2), size=f"{v['width']}x{v['height']}", has_sound=audio, sharp_changes=changes, quiet_parts=quiet, pictures=files,
           note="This only shows pictures. It can't hear: get the words another way before judging what is said.")
json.dump(rep, open(os.path.join(out, "report.json"), "w"), indent=1); print(json.dumps(rep, indent=1))
