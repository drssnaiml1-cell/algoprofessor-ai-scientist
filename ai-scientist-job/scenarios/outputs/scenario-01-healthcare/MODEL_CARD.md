# Model Card · AlgoProfessor DR Screener
**Release status:** DEMO / RESEARCH BUILD ONLY · not for patient decisions
**Model:** ViT · scratch · 1.20M params · ONNX opset 17 · input 28×28 RGB
**Intended use:** triage of colour fundus photos in rural clinics into REFER / REASSURE / UNGRADABLE. Decision support only; a clinician remains responsible.
**Not for:** diagnosing other eye disease, paediatric screening, or images from devices not validated below.

## Data
RetinaMNIST (DeepDRiD), official splits train 1080 / val 120 / test 400. Referable = grade ≥ 2.

## Operating point
Threshold 0.588, fixed on validation for sensitivity ≥ 0.9.

## Test performance (unseen eyes, 95% bootstrap CI)
| Metric | Value |
|---|---|
| AUC | 0.771 [0.720, 0.817] |
| Sensitivity | 0.789 [0.726, 0.848] |
| Specificity | 0.691 [0.627, 0.754] |
| QWK (5 grades) | 0.541 |
| ΔAUC vs baseline | -0.022 [-0.054, +0.007] |

## Per-camera stress test (frozen threshold)
|                             |   AUC |   Sensitivity |   Specificity |   Referral rate |   Flagged ungradable |
|:----------------------------|------:|--------------:|--------------:|----------------:|---------------------:|
| A · reference               | 0.771 |         0.789 |         0.691 |           0.525 |                0.018 |
| B · dark + warm sensor      | 0.77  |         0.139 |         0.95  |           0.09  |                0.292 |
| C · soft lens, low contrast | 0.704 |         0.939 |         0.327 |           0.792 |                0.03  |
| D · JPEG q=15 upload        | 0.76  |         0.806 |         0.65  |           0.555 |                0.018 |

## Known limitations
* Small validation set (n=120), so the threshold is noisy; recalibrate on local data before go-live.
* Camera shifts are simulated; validate prospectively on every real device model.
* Label noise: DR grading is subjective (see the inter-grader κ in §2.4).
