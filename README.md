# Tout Autour

**Fine-tuning an object detector to teach French from Montréal street photos.**
Jou-En (Zoe) Tsai · MGSC 673 Introduction to AI and Deep Learning · McGill University · Individual project

Take a photo on the street, and the model finds everyday Montréal objects and names them in French,
with a phrase and a short dialogue to learn. Walk, snap, learn.

- **App (runs in the browser):** https://claude.ai/artifact/5tZB35GeofLBJwAse6gNaC
- **Dataset:** Roboflow project, version 2: https://universe.roboflow.com/zoe-tsais-workspace/tout-autour/dataset/2
- **Report:** see `report/`

## What the model detects

YOLO11n fine-tuned from COCO weights on 241 self-collected photos (152 train, 26 validation, 63 test),
11 classes:

| Class | French |
| --- | --- |
| bike_lane | une piste cyclable |
| bixi_bike | un vélo BIXI |
| bixi_station | une station BIXI |
| construction_fence | une clôture de chantier |
| crosswalk | un passage pour piétons |
| hydrant | une borne-fontaine |
| mailbox | une boîte aux lettres |
| parking_sign | un panneau de stationnement |
| storefront_sign | une enseigne |
| traffic_cone | un cône orange |
| trash_bin | une poubelle |

## Results (validation / test mAP50)

| Experiment | Validation | Test |
| --- | --- | --- |
| E1 pretrained, frozen backbone | 0.588 | 0.321 |
| **E2 pretrained, full fine-tune (selected)** | **0.647** | 0.286 |
| E3 full fine-tune, no augmentation | 0.440 | 0.254 |
| E4 trained from scratch | 0.067 | 0.208 |

The model is selected on validation mAP50; the test set (whole held-out street zones) is used only for reporting.

## Repository structure

```
notebooks/
  ToutAutour_01_preprocess.ipynb   HEIC→JPEG, face blurring (YuNet), EXIF/GPS removal, location-based test split, Roboflow upload
  ToutAutour_02_train.ipynb        data checks and cleaning, baseline, experiments E1–E4, evaluation, model use, ONNX export
model/
  best.pt                          trained weights (E2), Ultralytics YOLO11n
  best.onnx                        same model exported for the browser app
app/                               React + TypeScript web app (model runs on-device with onnxruntime-web)
report/                            final report
```

## How to run

**Notebooks (Google Colab, GPU recommended).**
1. Put the project folder in Google Drive and open the notebooks in Colab.
2. Notebook 1 expects the raw photos in Drive. Notebook 2 downloads the dataset from Roboflow;
   the Roboflow API key is typed in at run time (`getpass`) and is never stored in the code.
3. Run all cells in order. Each training run takes about 3 minutes on a T4 GPU; finished runs are skipped on re-run.

**App.**
```
cd app
npm install
npm run dev
```

## Privacy

Faces were blurred and all EXIF metadata (including GPS) removed before any image was uploaded.
Raw photos and the private GPS log are not part of this repository.

## Use of AI tools

AI assistance (Claude, by Anthropic) was used for code, the app and drafting the report.
See Section 9 of the report for details.
