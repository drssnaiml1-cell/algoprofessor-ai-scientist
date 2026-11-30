# 🔬 AI Scientist Scenario Notebooks

Hands-on notebooks that turn the scenarios in the [AI Scientist Job Roles deck](../AlgoProfessor_AI_Scientist_Job_2026.pdf) into working code. Each notebook follows the six-stage workflow: **Frame → Data → Build → Evaluate → Ship → Monitor**.

> **Rule of the job:** no result counts until it beats a fair baseline on data the model has never seen.

| # | Scenario | Notebook | Colab | Dataset |
|---|---|---|---|---|
| 1 | 🏥 Healthcare: screening diabetic retinopathy in rural clinics | [S1_Healthcare_DR_Screening.ipynb](S1_Healthcare_DR_Screening.ipynb) | [Open in Colab](https://colab.research.google.com/github/drssnaiml1-cell/algoprofessor-ai-scientist/blob/main/ai-scientist-job/scenarios/S1_Healthcare_DR_Screening.ipynb) | RetinaMNIST (DeepDRiD), 1,600 real fundus photos |

---

## Scenario 1 · Screening diabetic retinopathy in rural clinics

<p align="center"><img src="outputs/scenario-01-healthcare/fig_input_output.png" width="90%" alt="Input retina photo to output REFER / REASSURE / RETAKE decision"/></p>

**Situation:** An eye-hospital chain photographs 2,000 retinas a day in 200 rural clinics, but only a few ophthalmologists can read them.
**Input → Output:** retina photo → AI model grades DR (0–4) → **REFER**, **REASSURE** or **RETAKE** (ungradable photo).
**Tools:** PyTorch · CNN · Vision Transformer · Grad-CAM · ONNX Runtime

| Stage | What the notebook does |
|---|---|
| 1 · Frame | Hypotheses H1/H2, target sensitivity ≥ 0.90, baselines written down before any results |
| 2 · Data | Class balance, image-quality audit (brightness, contrast, sharpness, field of view), leakage audit, inter-grader κ |
| 3 · Build | Hand-crafted-feature baseline → compact CNN → Vision Transformer, with class weights and augmentation |
| 4 · Evaluate | Threshold frozen on validation; paired-bootstrap ΔAUC; ablation; per-camera stress test; quality subgroups; Grad-CAM; error analysis |
| 5 · Ship | Ship gate, ONNX export + parity test, offline `screen()` function, Input → Output panel, model card, validation report |
| 6 · Monitor | PSI drift on inputs and scores, referral-rate alarms, doctor-hours saved |

### Results in the committed run
The notebook was executed at **28 px** with models trained from scratch on CPU (a quick classroom run). At that size the deep models do **not** significantly beat the hand-crafted baseline, and sensitivity at the frozen threshold is 0.79 against the 0.90 target. The ship gate therefore marks the export **"demo / research build only"**. That is the lesson: the notebook reports the evidence instead of moving the goalposts.

Run it at the default **128 px** (set `IMG_SIZE`, or the `DR_IMG_SIZE` environment variable), ideally on a GPU, and compare. Homework question 1 asks whether an ImageNet-pretrained model reverses the result.

### Outputs
Generated in [`outputs/scenario-01-healthcare/`](outputs/scenario-01-healthcare/):
[MODEL_CARD.md](outputs/scenario-01-healthcare/MODEL_CARD.md) · [validation_report.json](outputs/scenario-01-healthcare/validation_report.json) · [deploy_config.json](outputs/scenario-01-healthcare/deploy_config.json) · all figures.
The ONNX model (`dr_screener.onnx`) is regenerated when you run the notebook and is not committed.

### Notes
* **Simulated parts, clearly marked:** the three-grader agreement check (§2.4) and the four camera shifts (§4.4). RetinaMNIST ships one adjudicated grade and no camera metadata.
* **Data** downloads automatically from Zenodo into the shared, git-ignored `data/` folder at the repo root.

**Citation:** Yang J. et al., *MedMNIST v2*, Scientific Data 10, 41 (2023) · Liu R. et al., *DeepDRiD: Diabetic Retinopathy Grading and Image Quality Estimation Challenge*, Patterns 3(6) (2022).
