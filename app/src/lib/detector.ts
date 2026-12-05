/**
 * In-browser inference for the trained Tout Autour model.
 * best.pt (runs_v2/E2_pretrained_full) exported to ONNX with
 * `YOLO(best.pt).export(format='onnx', imgsz=640, opset=12, simplify=True)`.
 * Pre/post-processing mirrors Ultralytics: letterbox to 640, RGB/255, NMS per class.
 */
import * as ort from 'onnxruntime-web/wasm'
import { MODEL_CLASSES } from '@/data/vocab'

export const CONF_THRESHOLD = 0.2 // same as learn() in the notebook
export const LOW_CONFIDENCE = 0.4
const IOU = 0.45
const SIZE = 640
// The ONNX weights are shipped base64-encoded as text so the artifact host can serve them.
const MODEL_URL = './model/tout-autour-yolo11n.onnx.b64.txt'

export type Detection = {
  id: number
  cls: string
  conf: number
  box: { x: number; y: number; w: number; h: number } // original image pixels
}
export type DetectResult = { width: number; height: number; detections: Detection[]; ms: number }

let session: Promise<ort.InferenceSession> | null = null

export function loadModel(): Promise<ort.InferenceSession> {
  if (!session) {
    ort.env.wasm.wasmPaths = new URL('./ort/', document.baseURI).href
    ort.env.wasm.numThreads = 1 // sandboxed frame: no SharedArrayBuffer
    session = fetch(MODEL_URL)
      .then((r) => { if (!r.ok) throw new Error('model ' + r.status); return r.text() })
      .then((b64) => {
        const bin = atob(b64.trim())
        const bytes = new Uint8Array(bin.length)
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
        return ort.InferenceSession.create(bytes, { executionProviders: ['wasm'] })
      })
      .catch((e) => {
      session = null
      throw e
    })
  }
  return session
}

function letterbox(img: HTMLImageElement) {
  const w = img.naturalWidth
  const h = img.naturalHeight
  const scale = Math.min(SIZE / w, SIZE / h)
  const nw = Math.round(w * scale)
  const nh = Math.round(h * scale)
  const padX = (SIZE - nw) / 2
  const padY = (SIZE - nh) / 2
  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.fillStyle = 'rgb(114,114,114)'
  ctx.fillRect(0, 0, SIZE, SIZE)
  ctx.drawImage(img, Math.round(padX - 0.1), Math.round(padY - 0.1), nw, nh)
  const { data } = ctx.getImageData(0, 0, SIZE, SIZE)
  const area = SIZE * SIZE
  const input = new Float32Array(3 * area)
  for (let i = 0; i < area; i++) {
    input[i] = data[i * 4] / 255
    input[i + area] = data[i * 4 + 1] / 255
    input[i + 2 * area] = data[i * 4 + 2] / 255
  }
  return { input, scale, padX: Math.round(padX - 0.1), padY: Math.round(padY - 0.1), w, h }
}

function iou(a: Detection['box'], b: Detection['box']) {
  const x1 = Math.max(a.x, b.x)
  const y1 = Math.max(a.y, b.y)
  const x2 = Math.min(a.x + a.w, b.x + b.w)
  const y2 = Math.min(a.y + a.h, b.y + b.h)
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1)
  return inter / (a.w * a.h + b.w * b.h - inter + 1e-9)
}

export async function detect(img: HTMLImageElement): Promise<DetectResult> {
  const t0 = performance.now()
  const s = await loadModel()
  const { input, scale, padX, padY, w, h } = letterbox(img)
  const feeds = { [s.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, SIZE, SIZE]) }
  const out = (await s.run(feeds))[s.outputNames[0]]
  const d = out.data as Float32Array
  const n = out.dims[2] // 8400 candidate boxes
  const nc = out.dims[1] - 4
  const cands: Detection[] = []
  for (let i = 0; i < n; i++) {
    let best = 0
    let k = -1
    for (let c = 0; c < nc; c++) {
      const v = d[(4 + c) * n + i]
      if (v > best) { best = v; k = c }
    }
    if (best < CONF_THRESHOLD) continue
    const cx = d[i], cy = d[n + i], bw = d[2 * n + i], bh = d[3 * n + i]
    let x = (cx - bw / 2 - padX) / scale
    let y = (cy - bh / 2 - padY) / scale
    let x2 = (cx + bw / 2 - padX) / scale
    let y2 = (cy + bh / 2 - padY) / scale
    x = Math.max(0, x); y = Math.max(0, y); x2 = Math.min(w, x2); y2 = Math.min(h, y2)
    cands.push({ id: 0, cls: MODEL_CLASSES[k] ?? `class_${k}`, conf: best, box: { x, y, w: x2 - x, h: y2 - y } })
  }
  cands.sort((a, b) => b.conf - a.conf)
  const kept: Detection[] = []
  for (const c of cands) {
    if (kept.some((k) => k.cls === c.cls && iou(k.box, c.box) > IOU)) continue
    kept.push(c)
    if (kept.length >= 30) break
  }
  kept.forEach((k, i) => (k.id = i + 1))
  return { width: w, height: h, detections: kept, ms: Math.round(performance.now() - t0) }
}
