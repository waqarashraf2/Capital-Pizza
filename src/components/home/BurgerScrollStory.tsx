"use client";

import React, { useEffect, useRef, useState } from "react";

interface BurgerScrollStoryProps {
  onOrderBurgers?: () => void;
}

const ASSETS = {
  clipA:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185835_f1253cbc-996a-490c-905d-677c6da14425.mp4",
  clipB:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185836_305ff7ff-0eaa-40a9-8ebd-80013923a8f3.mp4",
  clipC:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185838_789c527a-dfa7-4c0e-b4c7-0dfcd9f9d5cc.mp4",
  still:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261212_185633_233ef90f-8e7e-4053-b048-5912caa9ab42.png&w=1920&q=85",
  plate:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261212_185641_f515eecd-aa12-4321-bd19-745355e006db.png&w=1920&q=85",
};

const BG_COLOR = "#110E09";
const FPS = 25;

const LABELS = [
  { text: "BRIOCHE", dx: 874, dy: 239, mx: 0.612, my: 0.232 },
  { text: "HOUSE SAUCE", dx: 866, dy: 335, mx: 0.595, my: 0.357 },
  { text: "DOUBLE SMASH", dx: 898, dy: 531, mx: 0.617, my: 0.598 },
  { text: "PICKLES", dx: 866, dy: 623, mx: 0.598, my: 0.71 },
];

const TAGS = [
  { text: "CLASSIC", x: 0.0993, y: 0.479 },
  { text: "BACON", x: 0.268, y: 0.421 },
  { text: "TRUFFLE", x: 0.4174, y: 0.495 },
  { text: "CHICKEN", x: 0.568, y: 0.321 },
  { text: "FIRE", x: 0.72, y: 0.509 },
  { text: "GARDEN", x: 0.8917, y: 0.396 },
];

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a), 0, 1);
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const WORKER_CODE = `
importScripts("https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js");

const canvas = new OffscreenCanvas(1280, 720);
const ctx = canvas.getContext("2d");

async function decodeClip(key, url) {
  try {
    const res = await fetch(url, { mode: "cors" });
    const buf = await res.arrayBuffer();
    buf.fileStart = 0;

    const mp4 = MP4Box.createFile();
    let track = null;
    const samples = [];

    await new Promise((resolve, reject) => {
      mp4.onError = reject;
      mp4.onReady = (info) => {
        track = info.videoTracks[0];
        if (!track) return reject(new Error("No video track"));
        mp4.setExtractionOptions(track.id, null, { nbSamples: 500 });
        mp4.start();
      };
      mp4.onSamples = (_id, _user, chunkSamples) => {
        for (const s of chunkSamples) samples.push(s);
        if (track && samples.length >= track.nb_samples) resolve();
      };
      mp4.appendBuffer(buf);
      mp4.flush();
      setTimeout(resolve, 4000);
    });

    if (!track || !samples.length) {
      self.postMessage({ type: "done", key });
      return;
    }

    const trak = mp4.getTrackById(track.id);
    let description;
    for (const entry of trak.mdia.minf.stbl.stsd.entries) {
      const box = entry.avcC || entry.hvcC || entry.vpcC;
      if (box) {
        const stream = new DataStream(undefined, 0, DataStream.BIG_ENDIAN);
        box.write(stream);
        description = new Uint8Array(stream.buffer, 8);
        break;
      }
    }

    const pending = [];
    const decoder = new VideoDecoder({
      output(frame) {
        const idx = Math.round((frame.timestamp / 1e6) * ${FPS});
        ctx.drawImage(frame, 0, 0, 1280, 720);
        frame.close();
        pending.push(
          canvas.convertToBlob({ type: "image/jpeg", quality: 0.86 }).then((blob) => {
            self.postMessage({ type: "frame", key, i: idx, blob });
          })
        );
      },
      error() {},
    });

    decoder.configure({
      codec: track.codec,
      codedWidth: track.track_width,
      codedHeight: track.track_height,
      description,
    });

    for (const s of samples) {
      decoder.decode(
        new EncodedVideoChunk({
          type: s.is_sync ? "key" : "delta",
          timestamp: (s.cts * 1e6) / s.timescale,
          duration: (s.duration * 1e6) / s.timescale,
          data: s.data,
        })
      );
    }

    await decoder.flush();
    await Promise.all(pending);
    decoder.close();
    self.postMessage({ type: "done", key });
  } catch (e) {
    self.postMessage({ type: "done", key, error: String(e) });
  }
}

self.onmessage = (e) => {
  const { key, url } = e.data;
  decodeClip(key, url);
};
`;

export const BurgerScrollStory: React.FC<BurgerScrollStoryProps> = ({
  onOrderBurgers,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);

  // UI refs for smooth 60fps imperative updates without React re-renders
  const s1LeftRef = useRef<HTMLDivElement>(null);
  const s1RightRef = useRef<HTMLDivElement>(null);
  const s2TitleRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const s3CopyRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dashWrapRef = useRef<HTMLDivElement>(null);
  const [activeDash, setActiveDash] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 820);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const plateEl = plateRef.current;
    if (!section || !canvas || !plateEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Frame blob store & ImageBitmap LRU cache
    const blobs: Record<string, Map<number, Blob>> = {
      A: new Map(),
      B: new Map(),
      C: new Map(),
    };
    const bitmaps = new Map<string, ImageBitmap>();
    const decodingKeys = new Set<string>();
    const MAX_BITMAPS = 60;

    let stillImg: HTMLImageElement | null = null;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = ASSETS.still;
    img.onload = () => {
      stillImg = img;
    };

    const requestBitmap = (clipKey: string, idx: number) => {
      const k = `${clipKey}:${idx}`;
      if (bitmaps.has(k) || decodingKeys.has(k)) return;
      const b = blobs[clipKey]?.get(idx);
      if (!b) return;
      decodingKeys.add(k);
      createImageBitmap(b)
        .then((bm) => {
          decodingKeys.delete(k);
          bitmaps.set(k, bm);
          if (bitmaps.size > MAX_BITMAPS) {
            const firstKey = bitmaps.keys().next().value;
            if (firstKey) {
              bitmaps.get(firstKey)?.close();
              bitmaps.delete(firstKey);
            }
          }
        })
        .catch(() => decodingKeys.delete(k));
    };

    const getBestBitmap = (clipKey: string, idx: number): ImageBitmap | null => {
      const exact = bitmaps.get(`${clipKey}:${idx}`);
      if (exact) return exact;
      requestBitmap(clipKey, idx);
      for (let d = 1; d <= 25; d++) {
        const prev = bitmaps.get(`${clipKey}:${idx - d}`);
        if (prev) return prev;
      }
      return null;
    };

    // Start Web Worker only if VideoDecoder + OffscreenCanvas are supported
    let worker: Worker | null = null;
    let clipAReady = false;
    let introStartedAt: number | null = null;
    let introDone = reducedMotion;

    if (
      typeof window !== "undefined" &&
      "VideoDecoder" in window &&
      "OffscreenCanvas" in window
    ) {
      const workerBlob = new Blob([WORKER_CODE], {
        type: "application/javascript",
      });
      const workerUrl = URL.createObjectURL(workerBlob);
      worker = new Worker(workerUrl);

      let startedBC = false;
      const startBC = () => {
        if (startedBC || !worker) return;
        startedBC = true;
        worker.postMessage({ key: "B", url: ASSETS.clipB });
        worker.postMessage({ key: "C", url: ASSETS.clipC });
      };

      worker.onmessage = (e) => {
        const { type, key, i, blob } = e.data;
        if (type === "frame" && blob) {
          blobs[key]?.set(i, blob);
          if (key === "A" && i < 12) requestBitmap("A", i);
          if (key === "B" && i < 8) requestBitmap("B", i);
          if (key === "C" && i < 8) requestBitmap("C", i);
        } else if (type === "done" && key === "A") {
          clipAReady = true;
          if (!introStartedAt) introStartedAt = performance.now();
          startBC();
        }
      };

      worker.postMessage({ key: "A", url: ASSETS.clipA });
      // Failsafe: start B & C after 6s even if A is slow
      const fallbackTimer = window.setTimeout(() => {
        if (!clipAReady) {
          clipAReady = true;
          if (!introStartedAt) introStartedAt = performance.now();
        }
        startBC();
      }, 6000);

      // Cleanup URL when unmounting
      section.dataset.workerUrl = workerUrl;
      section.dataset.fallbackTimer = String(fallbackTimer);
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = window.innerWidth;
      const H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let lastDash = -1;

    const drawClipFrame = (
      clipKey: string,
      tSec: number,
      fx: number,
      fy: number,
      fw: number,
      fh: number,
      alpha = 1,
      topStretch = true
    ) => {
      const exactF = tSec * FPS;
      const i0 = Math.max(0, Math.floor(exactF));
      const frac = exactF - i0;

      // Prefetch nearby frames
      for (let d = -2; d <= 6; d++) {
        if (i0 + d >= 0) requestBitmap(clipKey, i0 + d);
      }

      const bm0 = getBestBitmap(clipKey, i0);
      const bm1 = frac > 0.01 ? getBestBitmap(clipKey, i0 + 1) : null;

      if (!bm0) {
        if (stillImg) {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.drawImage(stillImg, fx, fy, fw, fh);
          ctx.restore();
        }
        return;
      }

      const drawOne = (bm: ImageBitmap, a: number) => {
        ctx.save();
        ctx.globalAlpha = a;
        ctx.drawImage(bm, fx, fy, fw, fh);
        if (topStretch && fy > 0) {
          ctx.drawImage(bm, 0, 0, bm.width, 2, fx, 0, fw, fy + 1);
        }
        ctx.restore();
      };

      drawOne(bm0, alpha);
      if (bm1) drawOne(bm1, alpha * frac);
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);

      const rect = section.getBoundingClientRect();
      const W = window.innerWidth;
      const H = window.innerHeight;
      const mobile = W <= 820;
      const u = mobile ? 1 : Math.min(W / 1440, H / 810);

      const scrollable = Math.max(1, rect.height - H);
      const s = clamp(-rect.top / scrollable, 0, 1);

      // Trigger intro when section enters view
      if (!introStartedAt && rect.top < H * 0.8 && clipAReady) {
        introStartedAt = now;
      }
      if (s > 0.002) introDone = true;

      // Update active dash state only when it changes
      const nextDash = s < 0.08 ? 0 : s < 0.72 ? 1 : 2;
      if (nextDash !== lastDash) {
        lastDash = nextDash;
        setActiveDash(nextDash);
      }

      // Compute frame placement
      const k2 = easeInOutCubic(seg(s, 0.02, 0.14));
      let fw: number, fh: number, fx: number, fy: number;
      if (!mobile) {
        fw = lerp(1394, 1477, k2) * u;
        fh = (fw * 9) / 16;
        fy = H / 2 + lerp(-431, -374, k2) * u;
        fx = W / 2 + lerp(4, -16, k2) * u - lerp(0.492, 0.48, k2) * fw;
      } else {
        fw = 2.0 * W;
        fh = (fw * 9) / 16;
        const cx = lerp(0.5 * W, 0.385 * W, k2);
        const cy = lerp(0.5 * H, 0.53 * H, k2);
        fx = cx - 0.485 * fw;
        fy = cy - 0.5 * fh;
      }

      // Plate placement
      const plateW = mobile ? 1.04 * W : 1440 * u;
      const plateH = (plateW * 9) / 16;
      const plateLeft = (W - plateW) / 2;
      const plateTop = mobile ? Math.max(220, (H - plateH) / 2 + 40) : H / 2 - 405 * u;
      const plateOpacity = smoothstep(seg(s, 0.765, 0.845));

      plateEl.style.width = `${plateW}px`;
      plateEl.style.height = `${plateH}px`;
      plateEl.style.left = `${plateLeft}px`;
      plateEl.style.top = `${plateTop}px`;
      plateEl.style.opacity = String(plateOpacity);

      // Landing transform (s: 0.75 -> 0.85)
      const land = easeInOutCubic(seg(s, 0.75, 0.85));

      // Clear canvas (transparent when plate is visible so plate shows behind!)
      ctx.clearRect(0, 0, W, H);
      if (land <= 0.001) {
        ctx.fillStyle = BG_COLOR;
        ctx.fillRect(0, 0, W, H);
      }

      // Determine active clip & timestamp
      let activeClip = "A";
      let activeT = 4.24;
      let seamClip: string | null = null;
      let seamT = 0;
      let seamAlpha = 0;

      if (s <= 0.001 && !introDone) {
        activeClip = "A";
        activeT = introStartedAt ? clamp((now - introStartedAt) / 1000, 0, 4.24) : 0;
      } else if (s < 0.3) {
        activeClip = "B";
        activeT = (s / 0.3) * 2.0;
        if (activeT < 0.5) {
          seamClip = "A";
          seamT = 4.24;
          seamAlpha = 1 - smoothstep(activeT / 0.5);
        }
      } else if (s < 0.4) {
        activeClip = "B";
        const prog = (s - 0.3) / 0.1;
        activeT = 2.0 + easeOutCubic(prog) * 2.2;
      } else if (s < 0.55) {
        activeClip = "B";
        activeT = 4.2;
      } else if (s < 0.75) {
        activeClip = "C";
        activeT = ((s - 0.55) / 0.2) * 3.3;
        if (activeT < 0.5) {
          seamClip = "B";
          seamT = 4.2;
          seamAlpha = 1 - smoothstep(activeT / 0.5);
        }
      } else {
        activeClip = "C";
        activeT = 3.3;
      }

      if (land > 0.001) {
        // Shrink & fly burger onto TRUFFLE plinth with elliptical cutout
        const burgerCx0 = fx + 0.493 * fw;
        const burgerCy0 = fy + 0.53 * fh;
        const targetK = (0.151 * plateW) / (0.346 * fw);
        const targetCx = plateLeft + 0.4155 * plateW;
        const targetCy = plateTop + 0.808 * plateH - (0.833 - 0.53) * fh * targetK;

        const curScale = lerp(1, targetK, land);
        const curCx = lerp(burgerCx0, targetCx, land);
        const curCy = lerp(burgerCy0, targetCy, land);

        const drawW = fw * curScale;
        const drawH = fh * curScale;
        const drawX = curCx - 0.493 * drawW;
        const drawY = curCy - 0.53 * drawH;

        drawClipFrame(activeClip, activeT, drawX, drawY, drawW, drawH, 1, false);

        // Soft elliptical mask so burger sits cleanly on the stone plinth
        const maskProg = clamp(land * 3, 0, 1);
        const rMult = lerp(3, 1, maskProg);
        const rx = 0.2 * drawW * rMult;
        const ry = 0.36 * drawH * rMult;

        ctx.save();
        ctx.globalCompositeOperation = "destination-in";
        ctx.translate(curCx, curCy);
        ctx.scale(rx, ry);
        const grad = ctx.createRadialGradient(0, 0, 0.75, 0, 0, 1);
        grad.addColorStop(0, "rgba(0,0,0,1)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        drawClipFrame(activeClip, activeT, fx, fy, fw, fh, 1, true);
        if (seamClip && seamAlpha > 0.01) {
          drawClipFrame(seamClip, seamT, fx, fy, fw, fh, seamAlpha, true);
        }

        // Feather left, right & bottom edges into #110E09
        const feather = Math.max(40, 0.04 * fw);
        ctx.fillStyle = BG_COLOR;
        if (fx > 0) ctx.fillRect(0, 0, fx + 1, H);
        if (fx + fw < W) ctx.fillRect(fx + fw - 1, 0, W - (fx + fw) + 2, H);
        if (fy + fh < H) ctx.fillRect(0, fy + fh - 1, W, H - (fy + fh) + 2);

        const gL = ctx.createLinearGradient(fx, 0, fx + feather, 0);
        gL.addColorStop(0, BG_COLOR);
        gL.addColorStop(1, "rgba(17,14,9,0)");
        ctx.fillStyle = gL;
        ctx.fillRect(fx, 0, feather, H);

        const gR = ctx.createLinearGradient(fx + fw, 0, fx + fw - feather, 0);
        gR.addColorStop(0, BG_COLOR);
        gR.addColorStop(1, "rgba(17,14,9,0)");
        ctx.fillStyle = gR;
        ctx.fillRect(fx + fw - feather, 0, feather, H);

        const gB = ctx.createLinearGradient(0, fy + fh, 0, fy + fh - feather);
        gB.addColorStop(0, BG_COLOR);
        gB.addColorStop(1, "rgba(17,14,9,0)");
        ctx.fillStyle = gB;
        ctx.fillRect(0, fy + fh - feather, W, feather);
      }

      // --- UI Layer Transitions ---
      // Section 1 copy
      const s1Op = 1 - smoothstep(seg(s, 0.02, 0.085));
      const s1Dy = -seg(s, 0, 0.1) * 60 * u;
      [s1LeftRef.current, s1RightRef.current].forEach((el) => {
        if (!el) return;
        el.style.opacity = String(s1Op);
        el.style.visibility = s1Op < 0.01 ? "hidden" : "visible";
        el.style.transform = `translate3d(0, ${s1Dy}px, 0)`;
      });

      // Section 2 Title
      const s2In = smoothstep(seg(s, 0.06, 0.12));
      const s2Out = 1 - smoothstep(seg(s, 0.6, 0.72));
      const s2Op = s2In * s2Out;
      const s2Rise = (1 - easeOutCubic(seg(s, 0.06, 0.13))) * 26 * u;
      const s2ExitY = -easeInOutCubic(seg(s, 0.6, 0.72)) * 0.28 * H;
      if (s2TitleRef.current) {
        s2TitleRef.current.style.opacity = String(s2Op);
        s2TitleRef.current.style.visibility = s2Op < 0.01 ? "hidden" : "visible";
        s2TitleRef.current.style.transform = `translate3d(-50%, ${s2Rise + s2ExitY}px, 0)`;
      }

      // Section 2 Labels + Leader Lines
      const labOut = 1 - smoothstep(seg(s, 0.555, 0.585));
      LABELS.forEach((lab, i) => {
        const el = labelRefs.current[i];
        const lineEl = lineRefs.current[i];
        if (!el || !lineEl) return;
        const inProg = seg(s, 0.36 + 0.012 * i, 0.4 + 0.012 * i);
        const op = smoothstep(inProg) * labOut;
        el.style.opacity = String(op);
        el.style.visibility = op < 0.01 ? "hidden" : "visible";

        const startX = mobile ? fx + lab.mx * fw + 7 : W / 2 + (lab.dx - 720) * u;
        const endX = mobile ? 0.655 * W : W / 2 + 240 * u;
        const yPos = mobile ? fy + lab.my * fh : H / 2 + (lab.dy - 405) * u;
        const fullLen = Math.max(18, endX - startX);
        const curLen = fullLen * lerp(0.2, 1, easeOutCubic(inProg));

        el.style.left = `${startX}px`;
        el.style.top = `${yPos}px`;
        lineEl.style.width = `${curLen}px`;
      });

      // Dashes fade out before landing
      const dashOp = 1 - smoothstep(seg(s, 0.68, 0.76));
      if (dashWrapRef.current) {
        dashWrapRef.current.style.opacity = String(dashOp);
        dashWrapRef.current.style.visibility = dashOp < 0.01 ? "hidden" : "visible";
      }

      // Section 3 Copy
      const s3Op = smoothstep(seg(s, 0.8, 0.88));
      const s3Rise = (1 - easeOutCubic(seg(s, 0.8, 0.88))) * 30 * u;
      if (s3CopyRef.current) {
        s3CopyRef.current.style.opacity = String(s3Op);
        s3CopyRef.current.style.visibility = s3Op < 0.01 ? "hidden" : "visible";
        s3CopyRef.current.style.transform = `translate3d(0, ${s3Rise}px, 0)`;
      }

      // Section 3 Tags
      TAGS.forEach((tag, i) => {
        const el = tagRefs.current[i];
        if (!el) return;
        const p = seg(s, 0.83 + 0.01 * i, 0.89 + 0.01 * i);
        const op = smoothstep(p);
        el.style.opacity = String(op);
        el.style.visibility = op < 0.01 ? "hidden" : "visible";
        el.style.left = `${plateLeft + tag.x * plateW}px`;
        el.style.top = `${plateTop + tag.y * plateH}px`;
        el.style.transform = `translate3d(-50%, ${(1 - easeOutCubic(p)) * 10}px, 0)`;
      });
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (worker) worker.terminate();
      if (section.dataset.workerUrl) URL.revokeObjectURL(section.dataset.workerUrl);
      if (section.dataset.fallbackTimer)
        clearTimeout(Number(section.dataset.fallbackTimer));
      bitmaps.forEach((bm) => bm.close());
      bitmaps.clear();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Capital Piza Smash Burger Scroll Story"
      className="relative w-full bg-[#110E09] text-[#F6EEDC] select-none"
      style={{ height: isMobile ? "520vh" : "600vh" }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#110E09]">
        {/* Layer 1: 6-Burger Line-up Plate */}
        <img
          ref={plateRef}
          src={ASSETS.plate}
          alt="Capital Piza Gourmet Burger Lineup"
          crossOrigin="anonymous"
          className="absolute pointer-events-none object-cover opacity-0"
        />

        {/* Layer 2: Scrubbed Film Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Layer 3: Section 1 Copy */}
        <div
          ref={s1LeftRef}
          className="absolute z-10 pointer-events-none left-6 sm:left-12 lg:left-[6%] top-20 lg:top-[27%] max-w-sm"
        >
          <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#E3B23C]">
            CAPITAL PIZA — SMASH BURGERS
          </div>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black font-display uppercase leading-[1.04] tracking-tight text-[#F6EEDC]">
            Burgers,
            <br />
            stacked one
            <br />
            layer at a time.
          </h2>
          {onOrderBurgers && (
            <button
              onClick={onOrderBurgers}
              className="pointer-events-auto mt-6 inline-flex items-center gap-3 px-6 py-3 rounded-full border-[1.5px] border-[#E3B23C] text-[#E3B23C] hover:bg-[#E3B23C] hover:text-[#17130F] text-xs font-bold uppercase tracking-[0.14em] transition"
            >
              <span>Order Now</span>
              <span>→</span>
            </button>
          )}
        </div>

        <div
          ref={s1RightRef}
          className="hidden lg:block absolute z-10 pointer-events-none right-[6%] top-[31%] max-w-xs"
        >
          <h3 className="text-4xl font-black font-display uppercase leading-[1.06] tracking-[0.06em] text-[#F6EEDC]">
            Smashed
            <br />
            to order.
          </h3>
          <p className="mt-4 text-base leading-relaxed text-[#F6EEDC]/85">
            Fresh halal beef & crispy zinger, thoughtfully layered and
            smash-seared for maximum flavour in every bite.
          </p>
        </div>

        {/* Layer 4: Section 2 Title */}
        <div
          ref={s2TitleRef}
          style={{ opacity: 0, visibility: "hidden" }}
          className="absolute z-10 pointer-events-none left-1/2 top-14 sm:top-16 text-center w-full px-4"
        >
          <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#E3B23C]">
            THE SMASH BUILD
          </div>
          <h2 className="mt-2 text-2xl sm:text-5xl font-black font-display uppercase tracking-[0.04em] text-[#F6EEDC]">
            Flavour in every layer.
          </h2>
        </div>

        {/* Layer 4b: Section 2 Leader-Line Labels */}
        {LABELS.map((lab, i) => (
          <div
            key={lab.text}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute z-10 pointer-events-none flex items-center gap-2 sm:gap-3 -translate-y-1/2"
          >
            <div
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              className="h-[1.5px] bg-[#F6EEDC]"
            />
            <span className="text-[10px] sm:text-sm font-bold uppercase tracking-[0.15em] text-[#F6EEDC] whitespace-nowrap">
              {lab.text}
            </span>
          </div>
        ))}

        {/* Layer 5: Section 3 Final Line-up Copy */}
        <div
          ref={s3CopyRef}
          style={{ opacity: 0, visibility: "hidden" }}
          className="absolute z-10 pointer-events-none left-6 sm:left-12 lg:left-[6%] top-16 sm:top-20 max-w-md"
        >
          <h2 className="text-3xl sm:text-5xl font-black font-display uppercase leading-[1.04] tracking-[0.04em] text-[#F6EEDC]">
            A burger for
            <br />
            every craving.
          </h2>
          <div className="mt-1 text-lg sm:text-2xl italic text-[#F6EEDC]/90 font-serif">
            The Capital Piza burger menu.
          </div>
          {onOrderBurgers && (
            <button
              onClick={onOrderBurgers}
              className="pointer-events-auto mt-5 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#E3B23C] hover:bg-[#f0c24d] text-[#17130F] text-xs font-black uppercase tracking-[0.14em] shadow-xl transition active:scale-95"
            >
              <span>See The Burger Menu</span>
              <span>→</span>
            </button>
          )}
        </div>

        {/* Layer 5b: Section 3 Six Burger Tags */}
        {TAGS.map((tag, i) => (
          <div
            key={tag.text}
            ref={(el) => {
              tagRefs.current[i] = el;
            }}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute z-10 pointer-events-none flex flex-col items-center gap-1.5"
          >
            <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.15em] text-[#F6EEDC] whitespace-nowrap">
              {tag.text}
            </span>
            <div className="w-[1.5px] h-2.5 sm:h-5 bg-[#F6EEDC]" />
          </div>
        ))}

        {/* Slider Dashes */}
        <div
          ref={dashWrapRef}
          className="absolute z-10 pointer-events-none bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3"
        >
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="h-[2.5px] w-7 sm:w-11 transition-colors duration-300"
              style={{
                backgroundColor:
                  activeDash === idx ? "#E3B23C" : "rgba(246,238,220,0.85)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
