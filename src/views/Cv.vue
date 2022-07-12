<template>
  <div class="container p-3">
    <div class="row">
      <div class="col-12"><p class="text-secondary">curriculum vitae</p></div>
      <div class="col-sm-12 col-md-4"><h1><span class="text-primary">John</span> Chang
      </h1></div>
      <div class="col-sm-12 col-md-8"><h1 class="text-sm-end text-start">Undergraduate in Info. Eng. & Media @ NTU</h1>
        <h3 class="text-sm-end text-start text-danger">GPA 4.6</h3>
      </div>
    </div>
    <div class="row py-4 ps-4">
      <div class="col-12">
        <h3 class="text-primary">Pursuing Data Science / Programming / R&D as Passion & Career</h3>
        <h4 class="text-secondary">Creative Digital Media as a Hobby</h4>
        <h5 class="text-secondary">Contact me through e-mail @ <a href="mailto:dev_evening@hotmail.com">dev_evening@hotmail.com</a>
        </h5>
      </div>
    </div>


    <div class="row border-bottom mb-2">
      <div class="col"><h1>Skills</h1></div>
    </div>
    <div class="row">
      <div class="col-lg-12 col-12">
        <h2>Programming</h2>
        <div class="row m-2">
          <div v-for="(skillSmalls, skillBig) in skills.programming" class="col-3 border">
            <p class="fw-bold pt-2">{{ skillBig }}</p>
            <div class="row p-2">
              <div v-for="skillSmall in skillSmalls" class="col badge p-2 m-1 bg-primary" style="font-size: 15px">
                {{ skillSmall }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-12 col-12">
        <h2>Others</h2>
        <div class="row m-2">
          <div v-for="(skillSmalls, skillBig) in skills.other" class="col-4">
            <p class="fw-bold pt-2">{{ skillBig }}</p>
            <div class="row p-2">
              <div v-for="(skillSmall, a) in skillSmalls" class="col badge p-2 m-1 bg-primary" style="font-size: 15px">
                {{ a }} {{ skillSmall === "" ? "" : `: ` + skillSmall }}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <div class="row border-bottom mb-3">
      <div class="col">
        <h1>Experience</h1>

      </div>
    </div>
    <div class="row">
      <div class="col-sm-12 col-md-12 border-bottom my-2" v-for="(exp, ix) in experiences">
        <div><p class="fw-bold">{{ ix + 1 }}.</p></div>
        <div class="row">
          <div class="col-lg-8 col-12">
            <h3 v-if="exp.link"><a :href="exp.link" class="link text-decoration-none">{{ exp.title }}</a></h3>
            <h3 v-else>{{ exp.title }}</h3>
          </div>
          <div class="col-lg-4 col-12">
            <h5 class="text-end">@ {{ exp.place }}</h5>
            <h5 class="text-end">{{ exp.time }}</h5>
          </div>
        </div>
        <div class="row">
          <div class="col-10">
            <p class="p-2" style="white-space: pre-line" v-html="exp.desc"/>
          </div>
        </div>
      </div>

    </div>


  </div>
</template>
<script lang="ts">
import ScrollParallax from 'vue3-parallax/src/components/ScrollParallax.vue';
import BaseImage from "@/components/BaseImage.vue";
import {defineComponent} from "vue";
export default defineComponent({
  name: "Release",
  components: {BaseImage, ScrollParallax},
  data() {
    return {
      experiences: [
        {
          title: "FRModel: 2D & 3D Multispectral Computer Vision for Tree Species Classification",
          place: "NTU",
          link: `https://github.com/Eve-ning/FRModel`,
          position: `Research Assistant`,
          time: `Aug 2020 – Now`,
          desc: `Developed a Python PyPi package solution to aid researchers in analysing drone-captured 3D LiDAR data and 2D Spectrogram GEOTIFF images for tree-segmentation using machine learning.`,
        },
        {
          title: `Anatomy of A Document Scanner with OpenCV2`,
          place: `NTU`,
          time: `Dec 2021`,
          desc: `
          Created an online Heroku-hosted Django-framework Python App to explore the inner workings of a document scanner self-developed using OpenCV2.
          Using a series of contour extractors, filters, thresholds and many other OpenCV2 functions, it yields rectangular-like objects within an image.
          `,
        },
        {
          title: `Document Understanding (CV + NLP)`,
          place: `IMDA (Infocomm Media Development Authority)`,
          time: `Jan 2022 - June 2022`,
          desc: `
          On top of scanning documents, detecting & understanding shipping labels is in high demand in
          Singapore Small-to-medium enterprises (SMEs). This project aims to deploy an open-source solution rivaling
          SOTA algorithms for box label information extraction on portable devices.

          Participating in an agile team, I developed the back-end Python OOP architecture and CI/CD Testing pipelines
          for CV + NLP evaluation on GitLab. Furthermore, researched on CV (with KVP) with PaddleOCR & AWS Textract.

          Successfully deployed a scalable, maintainable architecture with robust documentation for knowledge transfer
          to future interns.
          `,
        },
        {
          title: `Vertical Scrolling Rhythm Game Difficulty Estimation`,
          place: `NTU`,
          time: `Mar 2022 - Now`,
          desc: `A self-proposed research project under the Research Apprentice Programme (RAP) in NTU. We explore machine learning methods to estimate the difficulty of a rhythm game.

          As an avid hobbyist in rhythm gaming, I notice huge research gaps in difficulty estimation of maps. These unsatisfactory estimations causes unfair recommendations and bad player rankings.

          In this project, we set to use Deep Neural Networks to solve this issue. We use modern solutions such as Google Cloud, BigQuery, Collaborative Filtering and more exciting technologies.

          It's in the early-stages, and I'm working with like-minded international player researchers.
          `,
        },
        {
          title: `glcm-cupy: Open-Source Binned 5-Feature GLCM in CuPy for Computer Vision in CUDA`,
          place: `NTU`,
          link: `https://github.com/Eve-ning/glcm-cupy`,
          time: `Feb 2022 - Now	`,
          desc: `Re-implemented the GLCM on CUDA through CuPy.

          This has shown excellent initial results in time taken and reliability, yielding almost a 6000x efficiency increase, attributed to its in-Python compilation & GPU allocation methods.

          Learning from the Cython implementation mistakes, we employed heavy Unit Testing to ensure correct output. This project is still ongoing
          `,
        },
        {
          title: `glcmbin5: Open Sourced Binned Cython 5 Feature GLCM for Computer Vision in Cython`,
          place: `NTU`,
          link: `https://github.com/Eve-ning/glcmbin5`,
          time: `May 2019 - Now	`,
          desc: `Optimized GLCM processing of partitioned multispectral images using Cython, ~600 times faster than traditional for-loop processing & significant reduction in memory size with optimal memory usage.

          This is achieved using binning before GLCM processing, significantly reducing required GLCM size. Furthermore, the entire GLCM is never stored, instead only single GLCM windows are calculated and discarded as soon as the required features are calculated.

          This project is now superseded by its CuPy Implementation variant
          `,
        },
        {
          title: `FRModel-Streamlit: FRModel on the cloud.`,
          place: `NTU`,
          time: `Nov 2021 - Now`,
          desc: `During the FRModel project, team members were having trouble running the code on various platforms. Thus born FRModel-Streamlit, which migrates important CV functions to the cloud, hosted by Streamlit!`,
        },
        {
          title: `Data Migration Intern`,
          place: `KPMG Singapore`,
          time: `Apr 2019`,
          desc: `Migrated 1 TB MySQL database dump to CSV/MS Excel. Despite MySQL, nor SQL libraries in Python are available due to security. I migrated most of the database over using base Python and Excel.`,
        },
        {
          title: `Database Administrator`,
          place: `Singapore Police Force`,
          time: `Aug 2017 – Apr 2019`,
          desc: `Created a database system for the Emergency Response Team Training Unit to facilitate data-collection and querying of 600 officers. I use MS Access & Excel w/ SQL to create this pipeline.`,
        },
        {
          title: "Freelancer Committee Member",
          place: `NTU MLDA@EEE (Machine Learning & Data Analytics)`,
          time: `Mar 2020`,
          desc: `Presented a 1h30m "Intro to Python" Workshop for 30 undergraduates. This transitions to learning Machine Learning with PyTorch, Keras & Tensorflow in subsequent workshops.`,
        },
        {
          title: "Key Speaker",
          place: `ASME IES-NTU (American Society of Mechanical Engineers, Institution of Engineers)`,
          time: `Feb 2021`,
          desc: `Hosted a 3h workshop on "Advanced Python" for 40 undergraduates. I spoke about common practical usages and applications of Python beyond theory and academics.
          Not limited to Python Package Design, IDEs, Best code practices.`,
        },
        {
          title: `My Website: Eve-ning.github.io`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/Eve-ning.github.io`,
          time: `Aug 2021 - Now`,
          desc: `Created my own website hosted by GitHub using Vue.JS & Bootstrap 5 !`,
        },
        {
          title: `reamberPy: Open Sourced Python Package Game Add-on`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/reamberPy`,
          time: `May 2020 - July 2021`,
          desc: `Developed and maintained an open-source Python PyPi package for rhythm-game developers. Used modern Python practises such as stubs, dataclasses & metaprogramming.`,
        },
        {
          title: `ARXScore: Open Sourced Python XGBoost Game Difficulty Prediction`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/ARXScore`,
          time: `July 2021 - Now`,
          desc: `Using Player Time-Series performance & extracted features from Rhythm Game Maps, I train an XGBoost Regression Model to predict future Player Time-Series performance & output a singular descriptor for difficulty.`,
        },
        {
          title: `EveningAzure / EveningHeroku: A Django Web App for reamberPy`,
          place: `GitHub`,
          link: `https://evening-osu.herokuapp.com/analytics/render/`,
          time: `July 2021 - Now`,
          desc: `Using Player Time-Series performance & extracted features from Rhythm Game Maps, I train an XGBoost Regression Model to predict future Player Time-Series performance & output a singular descriptor for difficulty.`,
        },
        {
          title: `numpy_as_strided_guide: A LaTeX guide for NumPy's as_strided`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/numpy_as_strided_guide`,
          time: `Dec 2020`,
          desc: `Using a LaTeX, I created a guide on NumPy's as_strided to clarify doubts`,
        },
        {
          title: `reamber: Open Sourced C++ Windows UI Game Add-on`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/reamber`,
          time: `Dec 2017 - Apr 2020`,
          desc: `Developed and maintained an open-source C++ Qt Window UI for rhythm-game developers.`,
        },
        {
          title: `vsrgtools: Open Sourced R Package`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/vsrgtools`,
          time: `Jun 2019 - Aug 2019`,
          desc: `Developed and maintained an open-source R Package for Rhythm Game Developers. This contains many processing tools for maps, including an ad-hoc difficulty calculator & RCpp optimized functions`,
        },
        {
          title: `vsrgtools_ui: Web App Implementation of vsrgtools`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/vsrgtools_ui`,
          time: `May 2019 - July 2019`,
          desc: `Uploaded a Web App done in Rshiny to shinyapps.io to demonstrate vsrgtools difficulty parsing.`,
        }
      ],
      skills: {
        programming: {
          Python: ["numpy", "plotly", "gdal", "matplotlib", "pandas", "pillow", "scikit"],
          "Python ML": ["pytorch", "opencv2", "tensorflow", "keras", "cython", "xgboost", "cupy (CUDA)"],
          R: ['dplyr', 'ggplot2', 'rshiny'],
          'MS Office / Google': ['MS Excel', 'MS Access', 'Apps Script', 'Google Sheets'],
          Databases: ['MySQL', 'PostgreSQL', 'Google SQL'],
          'Cloud Platform': ['Azure', 'Heroku', 'Streamlit', 'Google Cloud', 'AWS'],
          'Web Dev': ["HTML", "CSS", "JS", "Vue.JS", "RShiny", "Django", "Bootstrap 4/5", "TypeScript", "npm"],
          'C#': ['Unity'],
          'C++': ['Qt', 'Boost'],
          Git: ['GitHub', 'GitLab'],
          Java: ['TomCat', 'JAVA EE'],
          LaTeX: ['Mathcha', 'Tikz', 'Overleaf'],
          Arduino: [],
        },
        other: {
          Art: {
            "Photoshop": "",
            "Cinema4D": "",
            "Adobe XD": "",
            "CLIP STUDIO": "",
          },
          Languages: {
            "English": "",
            "Chinese": "",
          },
          Management: {
            "Agile": "",
            "Scrum": "",
            "Jira": "",
            "Confluence": "",
          },
          Other: {
            "2D/3D Data Visualization": "",
            "Code Documentation": "",
            "Unit/Integration Testing": "",
            "Research Report Writing": "",
            "Mentoring": "",
          }
        }
      }
    }
  },
});
</script>

<style scoped>
</style>
