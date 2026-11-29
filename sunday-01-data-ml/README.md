<img src="../assets/logo_transparent.png" width="150" align="right" alt="Algo Professor"/>

# Sunday 1 — Data & Machine Learning Foundations

![Hours](https://img.shields.io/badge/Hours-1--5-0F6E7A?style=for-the-badge) ![Project](https://img.shields.io/badge/P1-Churn%20Intelligence-C9A227?style=for-the-badge)

**2 h hands-on teaching + 3 h real-time project work · GitHub submission by 18:00 local time**

| Material | File | Format |
|---|---|---|
| 📘 Student notes (slide-by-slide, elaborated) | [`notes/S01_Notes.pdf`](notes/S01_Notes.pdf) · [LaTeX source](notes/S01_Notes.tex) | PDF + LaTeX |
| 🏠 Mon–Sat project homework | [`HOMEWORK.md`](HOMEWORK.md) · also the last pages of the notes PDF | Markdown + PDF |
| 🖥️ Slides | [`slides/S01_Slides.pdf`](slides/S01_Slides.pdf) · [Beamer source](slides/S01_Slides.tex) | PDF + Beamer |
| 💻 Notebook (with outputs) | [`notebooks/S01_Data_ML_Foundations.ipynb`](notebooks/S01_Data_ML_Foundations.ipynb) · [Open in Colab](https://colab.research.google.com/github/drssnaiml1-cell/algoprofessor-ai-scientist/blob/main/sunday-01-data-ml/notebooks/S01_Data_ML_Foundations.ipynb) | Jupyter |
| 📊 Figures | [`figures/`](figures/) | PNG |
| 🎥 Introduction class (recording, 29 Nov 2026) | [Watch on YouTube](https://www.youtube.com/watch?v=kdfLfYdNkvY&t=25s) | Video |
| 🎥 Live code session (recording, 29 Nov 2026) | [Watch on YouTube](https://www.youtube.com/watch?v=orAa60Yb-b0) | Video |

**Datasets used:** UCI Adult Income, California Housing, IBM Telco Customer Churn — downloaded automatically into `data/` the first time you run the notebook.

**Deliverable:** P1 — Churn Intelligence. Tag your portfolio repo `sunday-1` and submit the release link before 18:00.

### Run it
```bash
pip install -r ../requirements.txt
jupyter lab notebooks/S01_Data_ML_Foundations.ipynb
```

### Rebuild the PDFs
```bash
../build_materials.sh 1
```
