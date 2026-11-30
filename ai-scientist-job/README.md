# 🧠 AI Scientist Job Roles: what AI Scientists do, in 10 real-world scenarios

A 34-slide deck on the AI Scientist role, built around 10 real-world job scenarios.

- ▶️ **[Video walkthrough (YouTube)](https://www.youtube.com/watch?v=Rq41zXmrtfI)**
- 📄 **[Slides (PDF)](AlgoProfessor_AI_Scientist_Job_2026.pdf)**
- 📊 **[Slides (PowerPoint)](AlgoProfessor_AI_Scientist_Job_2026.pptx)**
- 🧾 **[LaTeX source](source/AlgoProfessor_AI_Scientist_2026.tex)**
- 🔬 **[Scenario notebooks](scenarios/)**: runnable code for the scenarios, starting with [Scenario 1 · Healthcare DR screening](scenarios/S1_Healthcare_DR_Screening.ipynb)

## What it covers
1. **The AI Scientist job:** definition, eight work streams, the six-stage workflow, deliverables, and how the role differs from Data Scientist, ML Engineer and AI Engineer.
2. **Ten real-world scenarios:** healthcare, fintech, e-commerce, manufacturing, agriculture, cybersecurity, energy, drug discovery, a frontier AI lab and an enterprise policy assistant. Each scenario has an Input → AI model → Output → Impact diagram.
3. **How the work runs:** a day in the life, a typical week and the research loop.
4. **How the job is judged:** KPIs and a sample job description.
5. **At the top companies:** AI Scientist work at trillion-dollar companies and AI unicorns.
6. **Skills and growth:** the toolkit and the career ladder.

The scenarios are illustrative composites of typical AI Scientist projects, not client case studies.

## Rebuild the PDF
```bash
cd source
xelatex AlgoProfessor_AI_Scientist_2026.tex
xelatex AlgoProfessor_AI_Scientist_2026.tex
```
The LaTeX file needs the `icons/` folder and `logo_orig.png` beside it, and uses the Carlito and Caladea fonts.
`content.json` holds all slide text. `build_tex.py` regenerates the `.tex` file and `build_pptx.js` regenerates the PowerPoint from it.

Icons: Font Awesome Free (CC BY 4.0) via react-icons.
