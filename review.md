# GitHub Portfolio — Website Reference

**GitHub:** https://github.com/Eve-ning/
**Portfolio:** https://eve-ning.github.io/

## 1. Portfolio positioning

The portfolio should present a software engineer with strong experience in machine learning, scientific computing, developer tooling, and application development.

The central theme:

> Building software systems and developer-facing tools that make complex technical problems usable, reproducible, and accessible.

Avoid positioning the portfolio as exclusively machine-learning focused. Several of the strongest projects demonstrate software architecture, library engineering, performance optimization, application development, and technical leadership.

### Main engineering disciplines

- Software Engineering
- Developer Experience
- Application Development
- Machine Learning Engineering
- Scientific Computing
- Data Engineering
- Infrastructure Engineering
- Game Development
- Applied Research

Categories should describe engineering disciplines rather than technologies. Reuse them where appropriate, but don't force every project to have the same number of categories.

### Editorial classification

| Status | Meaning |
|---|---|
| Featured | Full project entry |
| Document | Shorter entry or technical artifact |
| Archive | Preserve in repository history, but don't feature prominently |
| Exclude | Fork, duplicate, unrelated contribution, or insufficient original work |

---

# 2. Featured projects

## 2.1 FRModel — Forest Recovery Digital Companion

**Repository:** https://github.com/Eve-ning/FRModel

**Categories**
- Machine Learning Engineering
- Computer Vision
- Scientific Computing
- Cloud Architecture

**Description**

Led the engineering of an end-to-end machine-learning and computer-vision solution for multispectral forest research. Developed a binned, Cython-optimized GLCM feature extraction implementation to reduce computational and memory overhead, and built the supporting research application for ecologists to inspect and classify forest data.

**Technology inventory**

- Languages: Python · C
- ML / Scientific Computing: PyTorch Lightning · OpenCV · CUDA · Cython
- Data / Geospatial: ArcGIS · GDAL
- Cloud / Infrastructure: Google Cloud Storage · Compute Engine · Vertex AI · Terraform
- Testing & Delivery: GitHub Actions · pytest
- Collaboration: Confluence · Jira

**Personal contributions**

- Developed the GLCM binning optimization.
- Implemented the Cython-based GLCM feature extraction.
- Implemented the complete glcm-cupy GPU-backed extension using CuPy.
- Built FRDC-UI end-to-end, owning the application implementation.
- Helped deploy CVAT on the university network and configure VPN-subnet access so researchers could perform asynchronous annotation.

**Editorial notes**

- FRDC-UI is part of the same research solution. Do not create a separate portfolio entry.
- The GLCM implementation is a major individual engineering contribution.
- The published benchmark reports a substantial speedup over a scikit-image baseline. Retain the qualification that it is a reported result rather than presenting it as a universal modern-hardware comparison.
- CVAT deployment is a supporting infrastructure contribution, not the main project narrative.

## 2.2 Opal — Player Performance Prediction

**Repositories:**
- https://github.com/Eve-ning/opal
- https://github.com/Eve-ning/opal-v2

**Categories**
- Machine Learning Engineering
- Applied Research
- Model Interpretability
- Data Engineering

**Description**

Independently developed an end-to-end performance-prediction system for osu!mania, learning player and beatmap representations from historical scores to estimate unseen performance. Reworked the model in V2 with guided embedding constraints to improve interpretability while simplifying the architecture.

**Technology inventory**

- Languages: Python
- ML: PyTorch · PyTorch Lightning · NumPy · pandas · scikit-learn
- Modeling: Embedding Optimization · Matrix Factorization
- Data / Graphs: NetworkX · SQLAlchemy
- Application: Streamlit · Plotly
- Testing & Delivery: GitHub Actions · pytest

**Personal contributions**

Owned the project end-to-end, including data preparation, model architecture, training, evaluation, and the Streamlit application.

**Editorial notes**

- Combine V1 and V2 into one portfolio project.
- Present V2 as the technical evolution of the original work.
- Supporting article: https://eve-ning.github.io/2024/07/26/opal-v2.html

## 2.3 osu! View — Rhythm Game Data Tooling

**Main repository:** https://github.com/Eve-ning/osu-view

**Supporting repositories:**
- https://github.com/Eve-ning/osu-tools-docker
- https://github.com/Eve-ning/osu-view-sr-calc
- https://github.com/Eve-ning/osu-data

**Categories**
- Developer Tools
- Data Engineering
- DevOps & Automation

**Description**

Built a suite of containerized data-science tools for osu!, automating beatmap data selection, difficulty recalculation, and dataset generation. Integrated configurable SQL queries, Dockerized osu! tooling, and GitHub Actions workflows to make data processing repeatable across different environments.

**Technology inventory**

- Languages: Python · C#
- Data: SQL · MySQL
- Infrastructure: Docker · Docker Compose
- Automation: GitHub Actions
- Tooling: osu-tools · .NET

**Engineering themes**

- Automated dataset retrieval and selection.
- SQL-driven beatmap selection.
- Containerized calculation environments.
- Configurable osu! and osu-tools branches.
- Automated computation and artifact generation.

**Editorial notes**

Treat this as one connected ecosystem, not four unrelated entries. The individual repositories support the overall data-processing workflow.

## 2.4 Jio — Social Fishing Game

**Repository:** https://github.com/Eve-ning/Jio

**Categories**
- Game Development
- Technical Leadership
- Multiplayer Application Development

**Description**

Led the technical development of a multiplayer social game, owning the majority of its implementation while guiding a 10-person university team. Established Git-based collaboration workflows, implemented core game systems, and helped teammates translate their artwork into waypoint-driven animations.

**Technology inventory**

- Languages: C#
- Game Engine & Frameworks: Unity · Photon PUN 2 · Photon Voice 2
- Development Practices: Git · Collaborative Development

**Personal contributions**

- Led the majority of the technical implementation.
- Introduced teammates to Git and collaborative development.
- Implemented most of the game.
- Helped teammates learn waypoint-based animation.
- Worked alongside artistically focused teammates who created the visual assets and animation frames.

**Editorial notes**

Do not state the estimated 80% contribution as a numerical claim. The phrase "led the majority of the technical implementation" communicates the responsibility more effectively.

## 2.5 re:amber — C++ Rhythm Game Editor

**Repository:** https://github.com/Eve-ning/reamber

**Related repositories:**
- https://github.com/Eve-ning/reamber_base
- https://github.com/Eve-ning/reamber_base_test

**Categories**
- Desktop App Development
- Developer Tools
- Game Tooling
- C++ Library Engineering

**Description**

Developed a C++/Qt rhythm-game editor backed by a reusable C++ library for beatmap objects and timing transformations, including Lagrangian waypoint interpolation. The project has been downloaded thousands of times.

**Technology inventory**

- Languages: C++
- Frameworks & Libraries: Qt · Boost
- Build: CMake
- Platform: Windows

**Engineering themes**

- Separation of editor and reusable data library.
- Singular and collection-based object representations.
- Template-based collection abstractions.
- Beatmap parsing and serialization.
- Timing and offset manipulation algorithms.
- Unit testing.

**Editorial notes**

The reusable library is an important part of this project's value. Don't describe it as only a GUI application.

## 2.6 reamberPy — Python VSRG Tooling Ecosystem

**Repository:** https://github.com/Eve-ning/reamberPy

**Categories**
- Python Library Engineering
- Developer Tools
- Web Applications
- Cloud Deployment

**Description**

Developed a Python library for VSRG format processing and built accompanying analysis applications, taking the tooling from a Django web deployment to a Streamlit-hosted application.

**Technology inventory**

- Languages: Python
- Frameworks & Libraries: Django · Streamlit · Plotly · NumPy · pandas · Bootstrap 5
- Testing & Delivery: pytest · GitHub Actions
- Documentation & Hosting: Sphinx · GitHub Pages
- Hosting: Heroku · Microsoft Azure · Streamlit Cloud

**Engineering themes**

- Python library development.
- Format processing.
- Analysis and visualization tools.
- Web application development.
- Documentation and deployment.

**Editorial notes**

Keep the library and associated applications together as one ecosystem.

## 2.7 SNN Voice Classification

**Repository:** https://github.com/Eve-ning/snn_voice

**Categories**
- Applied Research
- Deep Learning
- ML Engineering

**Description**

Independently implemented and documented a research project investigating the retraining of convolutional neural networks as spiking neural networks for audio classification. Developed the complete experimentation and training pipeline, conducted the experiments, and authored the research paper.

**Technology inventory**

- Languages: Python
- ML / Audio: PyTorch · PyTorch Lightning · snnTorch · torchaudio
- Experimentation: Hydra · TensorBoard
- Testing & Delivery: GitHub Actions

**Personal contributions**

- The research problem was originally proposed by a professor.
- Independently implemented the complete project.
- Developed the experimentation and training framework.
- Conducted the experiments.
- Authored the research paper.

**Editorial notes**

Describe this as independently executed research, not as a research question you originated. The distinction between the professor's initial problem and your implementation and paper authorship is important.

---

# 3. Document and supporting projects

These projects demonstrate additional technical depth, but should not necessarily receive the same visual prominence as the featured entries.

## 3.1 glcm-cupy

**Repository:** https://github.com/Eve-ning/glcm-cupy

**Categories**
- GPU Computing
- Scientific Computing
- Python Library Engineering

**Description**

Extended binned GLCM feature extraction to GPU-backed processing with CuPy, implementing the complete GPU-oriented library for accelerated image texture analysis.

**Technology inventory**

- Languages: Python
- GPU / Scientific Computing: CUDA · CuPy · NumPy · scikit-image
- Testing: pytest

**Editorial notes**

This is your complete implementation. Keep it as a separate supporting project because it demonstrates GPU computing beyond the Cython implementation in FRModel.

## 3.2 vsrgtools and vsrgtools_ui

**Repositories:**
- https://github.com/Eve-ning/vsrgtools
- https://github.com/Eve-ning/vsrgtools_ui

**Categories**
- Scientific Computing
- Data Analysis
- Application Development

**Description**

Developed an R/Rcpp rhythm-game analysis toolkit with interactive Shiny visualizations, exposing chart parsing, motion, density, and gameplay-pattern metrics through a configurable interface.

**Technology inventory**

- Languages: R · C++
- Frameworks: Rcpp · Shiny
- Visualization: Plotly

**Editorial notes**

These repositories demonstrate analytical tooling and native-code integration. Consider grouping them together as one supporting project.

## 3.3 vsrg

**Repository:** https://github.com/Eve-ning/vsrg

**Categories**
- C++ Library Engineering
- Software Architecture
- Game Tooling

**Description**

Explored an extensible C++ architecture for representing vertical-scrolling rhythm-game formats through reusable timed objects, polymorphic map interfaces, and shared object collections.

**Technology inventory**

- Languages: C++
- Libraries: STL · shared_ptr

**Editorial notes**

Keep the description focused on the architecture that was implemented. Don't imply that universal format support was completed.

## 3.4 osuParse and osuAlgorithms

**Repositories:**
- https://github.com/Eve-ning/osuParse
- https://github.com/Eve-ning/osuAlgorithms

**Categories**
- C++ Library Engineering
- Algorithm Design
- Game Analytics

**Description**

Earlier C++ experiments in beatmap parsing and analysis, exploring reusable object representations and algorithms for note density and per-column gameplay metrics.

**Editorial notes**

These are better preserved as experimental work than as individual featured projects.

## 3.5 numpy_as_strided_guide

**Repository:** https://github.com/Eve-ning/numpy_as_strided_guide

**Categories**
- Technical Documentation
- Scientific Computing

**Description**

Created a technical guide explaining NumPy's as_strided functionality and its use in array manipulation.

**Editorial notes**

A short documentation entry is sufficient.

## 3.6 MLWeek-D1

**Repository:** https://github.com/Eve-ning/MLWeek-D1

**Categories**
- Technical Education
- Python
- Data Analysis

**Description**

Developed introductory Python and data-preparation teaching material for a short machine-learning workshop.

**Editorial notes**

Include only if you want to demonstrate technical communication and teaching.

---

# 4. Existing website entries to revise

## This Website

**Repository:** https://github.com/Eve-ning/eve-ning.github.io

**Categories**
- Frontend Development
- Interactive Tools
- Technical Communication

**Suggested description**

Designed and developed a Vue-based portfolio with interactive VSRG pattern experiences, integrating technical content, mathematical rendering, and custom frontend interactions.

**Technology inventory**

- Languages: JavaScript · TypeScript
- Frameworks & Libraries: Vue · Bootstrap 5 · Vue Router · Markdown-it · KaTeX · Mermaid
- Build: Vite

**Editorial notes**

Keep this entry, but give the main engineering projects more prominence.

---

# 5. Archive and exclude decisions

## Archive

| Repository / project | Reason |
|---|---|
| NDRect | Interesting N-dimensional rectangle composition experiment, but not developed further |
| ppshift | Earlier rhythm-game difficulty-prediction exploration |
| ppshift_ml | Early ML-based difficulty prediction; useful historical context for Opal |
| ARXScore | Earlier XGBoost-based difficulty estimation; group with Opal's research history |
| osu-Replay-Analyzer | Older interactive analysis application |
| osuParse | Earlier C++ parsing experiment |
| osuAlgorithms | Earlier C++ algorithm experiment |
| bejeweled_sim / bejeweled_sim2 | Small algorithmic experiments |
| ManiaLib | Older rhythm-game library work |
| osuda-requests | Personal map-analysis requests |
| SV-Crash-Course-LaTeX | Narrow technical documentation artifact |
| Storyboarder | C# learning repository |
| website-jekyll | Older personal website |
| Older rhythm-game experiments | Preserve as experimental history |

## Exclude from portfolio

| Repository / project | Reason |
|---|---|
| Tree-Classification | Implementation belongs to a colleague |
| 2D_FFT_Tree_Crowns | Explicitly excluded from this audit |
| snntorch | Upstream library |
| dvc and dvc-objects | Upstream repositories |
| osu, osu-wiki, osu-tools | Upstream projects or copies |
| Quaver.API | Appears to be an upstream project copy |
| osu-replay-parser | Existing parser by another author |
| website-svelte | Starter template unless substantial original modifications are established |
| 7k-archive-discord-bot | Package metadata points to another author's repository |
| om-to-cmod | Supporting contribution to another developer's project |

---

# 6. Recommended website ordering

The recommended ordering is based on the breadth of engineering demonstrated, project completeness, and relevance to your software engineering and R&D positioning.

1. FRModel / Forest Recovery Digital Companion
2. Opal — Player Performance Prediction
3. osu! View — Rhythm Game Data Tooling
4. SNN Voice Classification
5. Jio — Social Fishing Game
6. re:amber — C++ Rhythm Game Editor
7. reamberPy — Python VSRG Tooling Ecosystem

Supporting entries:
- glcm-cupy
- vsrgtools
- vsrg
- numpy_as_strided_guide
- osuParse / osuAlgorithms
- MLWeek-D1

The website does not need to show every project at equal size. The featured entries should carry the main narrative.

---

# 7. Overall professional narrative

The strongest portfolio narrative is not simply that you have experience with machine learning.

Your work demonstrates several recurring engineering capabilities:

**Software and developer tooling**
- Building reusable libraries.
- Designing domain-specific APIs and abstractions.
- Developing desktop and web applications.
- Improving developer workflows.

**Scientific and computational engineering**
- Cython and GPU acceleration.
- Image-processing algorithms.
- ML experimentation frameworks.
- Data processing and visualization.

**Infrastructure and delivery**
- Cloud-based research workflows.
- Containerized processing.
- CI/CD automation.
- Research infrastructure deployment.

**Technical leadership**
- Leading implementation in a multidisciplinary team.
- Enabling teammates to use development tools.
- Translating research requirements into usable software.

The overall positioning should be:

> A software engineer with a strong foundation in machine learning and scientific computing, experienced in building developer tools, reusable software systems, and end-to-end applications.

This gives the portfolio a coherent identity without hiding the breadth of your interests.

---

# 8. Final editorial guidelines

1. Lead descriptions with what was built and what you owned.
2. Describe outcomes where there is evidence, but avoid unsupported metrics.
3. Distinguish personal contributions from team contributions.
4. Use technology inventories to show implementation breadth, not to repeat the narrative.
5. Keep related repositories together when they form one ecosystem.
6. Don't turn every experiment into a featured project.
7. Preserve interesting experiments in an archive rather than deleting them.
8. Prefer engineering disciplines as categories and technologies as inventory.
9. Keep descriptions concise and responsibility-first.
10. Do not imply that a research question, model, or application was independently originated if it was proposed by someone else.

**End of portfolio reference.**
