# Tout Autour — web app

React + TypeScript + Tailwind + shadcn/ui-style components + Lucide icons.
The trained YOLO11n model (runs_v2/E2_pretrained_full/best.pt) runs **in the browser** with onnxruntime-web,
so photos never leave the device and no server is needed.

## Integration with the notebook (minimum change)
1. Notebook section 14 exports `best.pt` → ONNX (no retraining) and adds `detect_json()` for a Python route.
2. `public/model/tout-autour-yolo11n.onnx.b64.txt` = that ONNX file, base64-encoded (the artifact host serves text, not .onnx).
3. `src/lib/detector.ts` mirrors Ultralytics: letterbox 640, RGB/255, conf 0.2, class-wise NMS (IoU 0.45).
4. `src/data/vocab.ts`: `VOCAB` is copied verbatim from the notebook (source of truth). English, gender and
   "On parle ?" dialogues are a separate, hand-written content layer.

## Run locally
npm install && npm run dev      # build: npm run build → dist/
