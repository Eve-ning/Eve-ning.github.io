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
      <div class="col">
        <h1 class="bi-check">Skills</h1>
      </div>
    </div>
    <div class="row p-3">
      <div class="col-lg-9 col-12 border-end">
        <h2 class="bi-code-square">Programming</h2>
        <div class="row m-2">
          <div v-for="(skillSmalls, skillBig) in skills.programming" class="col-3">
            <p class="fw-bold pt-2 border-bottom border-3">{{ skillBig }}</p>
            <div class="row p-1">
              <div v-for="skillSmall in skillSmalls" class="col badge p-2 m-1 bg-primary" style="font-size: 13px">
                {{ skillSmall }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-12">
        <h2 class="bi-brush">Others</h2>
        <div class="row m-2">
          <div v-for="(skillSmalls, skillBig) in skills.other" class="col-12">
            <p class="fw-bold pt-2 border-bottom border-3">{{ skillBig }}</p>
            <div class="row p-1">
              <div v-for="(skillSmall, a) in skillSmalls" class="col badge p-2 m-1 bg-primary" style="font-size: 13px">
                {{ a }} {{ skillSmall === "" ? "" : `: ` + skillSmall }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="row border-bottom pb-3 mb-3">
      <div class="col-6">
        <div class="row">
          <div class="col">
            <h1 class="bi-award">Certifications</h1>
          </div>
        </div>
        <div class="list-group">
          <a class="list-group-item text-primary fw-bold bi-code" href="https://learn.aisingapore.org/professionals/">AI
            FOR INDUSTRY® - Literacy in AI</a>
          <a class="list-group-item text-primary fw-bold bi-code" href="https://learn.aisingapore.org/professionals/">AI
            FOR INDUSTRY® - Foundations in AI</a>
          <a class="list-group-item text-primary fw-bold bi-google"
             href="https://www.coursera.org/professional-certificates/google-data-analytics">Google Data Analytics -
            Foundations: Data, Data, Everywhere</a>
          <a class="list-group-item text-primary fw-bold bi-google"
             href="https://www.coursera.org/professional-certificates/google-data-analytics">Google Data Analytics - Ask
            Questions to Make Data-Driven Decisions</a>
        </div>
      </div>
      <div class="col-6">
        <div class="row">
          <div class="col">
            <h1 class="bi-card-checklist">Achievements</h1>
          </div>
        </div>
        <div class="list-group">
          <a class="list-group-item text-primary fw-bold bi-pencil"
             href="https://www.ntu.edu.sg/education/undergraduate-research-experience-on-campus-(ureca)">Joined NTU
            URECA Programme!</a>
          <a class="list-group-item text-primary fw-bold bi-pencil"
             href="https://www.ntu.edu.sg/research/research-careers/research-assistant-professorship-(rap)">Joined NTU
            RAP Programme!</a>
          <a class="list-group-item text-primary fw-bold bi-check-square"
             href="https://aisingapore.org/student-outreach-programme/">Joined AI Singapore Student Outreach
            Programme!</a>
          <a class="list-group-item text-primary fw-bold bi-check-square" href="https://grow.google/intl/ALL_sg/">Accepted
            into NTU-Google Scholarship! (Grow with Google)</a>
          <a class="list-group-item text-primary fw-bold bi-calendar" href="https://github.com/Eve-ning">Coded for over
            5 years!</a>
          <a class="list-group-item text-primary fw-bold bi-star" href="https://github.com/Eve-ning">50 total GitHub
            Stars!</a>
        </div>
      </div>
    </div>

    <div class="row border-bottom mb-3">
      <div class="col">
        <h1 class="bi-gear">Experience</h1>
      </div>
    </div>

    <div class="row mb-2" v-for="(exp, ix) in experiences">
      <div class="col-lg-9 col-12 border-start border-secondary" :class="{'border-3': ix % 2 === 1}">
        <p class="bi-text-paragraph text-secondary fst-italic">{{ ix }}</p>
        <p class="h5">
          <a class="text-primary text-decoration-none bi-arrows-angle-expand"
             data-bs-toggle="collapse"
             :href="`#expCollapse${ix}`"
             role="button"
             aria-expanded="false"
             :aria-controls="`expCollapse${ix}`"
          ><span class="text-body ps-2">{{ exp.title }}</span></a>
        </p>
        <p>
          <span class="bi-question-square-fill text-secondary"></span>
          <span class="fw-bold text-secondary ps-2">{{ exp.summary }}</span>
        </p>
        <div class="row collapse" :id="`expCollapse${ix}`">
          <div class="col-12">
            <p v-if="exp.link">
              <a :href="exp.link" class="link text-decoration-none fw-bold bi-link">Link To Project</a>
            </p>
          </div>
          <div class="row">
            <div class="col">
              <p style="white-space: pre-line" v-html="trim(exp.desc)"/>
            </div>
          </div>
        </div>

      </div>

      <div class="col-lg-3 col-12">
        <h5 class="text-lg-end">
          <p><span class="bi-geo-alt-fill"></span> {{ exp.place }}</p>
          <p><span class="bi-clock-history"></span> {{ exp.time }}</p>
        </h5>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import ScrollParallax from 'vue3-parallax/src/components/ScrollParallax.vue';
import BaseImage from "@/components/BaseImage.vue";
import {defineComponent} from "vue";

const r = RegExp("\n");
export default defineComponent({
  name: "Release",
  components: {BaseImage, ScrollParallax},
  data() {
    return {
      experiences: [
        {
          title: `Document Understanding (CV + NLP)`,
          place: `IMDA`,
          time: `01/22 - 06/22`,
          summary: `Grabbing information from labels on delivery packages takes many steps, from barcode scanning to typing out labels, with emerging CV technologies, how can we make it efficient?`,
          desc: `
          On top of scanning documents, detecting & understanding shipping labels is in high demand in
          Singapore Small-to-medium enterprises (SMEs).

          This project aims to deploy an open-source solution rivaling SOTA algorithms for box label information extraction on portable devices.

          Participating in an agile team, I developed the back-end Python OOP architecture and CI/CD Testing pipelines
          for CV + NLP evaluation on GitLab. Furthermore, researched on CV (with KVP) with PaddleOCR & AWS Textract.

          We successfully deployed a scalable, maintainable architecture with robust documentation for knowledge transfer
          to future interns.
          `,
        },
        {
          title: "FRModel: 2D & 3D Multispectral Computer Vision for Tree Species Classification",
          place: "NTU",
          link: `https://github.com/Eve-ning/FRModel`,
          position: `Research Assistant`,
          time: `08/20 – Now`,
          summary: `How I supported a Computer Vision Research Project by creating a Utility Package`,
          desc: `
          Working with oddly formatted data brings forth many consistency issues, especially if it's in an uncommon format.
          We're talking about 3D LiDAR data and 2D Spectrogram GEOTIFF tree images.

          I foresaw that it'll be challenging for the data scientists to load & preprocess the data, thus FRModel was born.

          The data scientists adopted this framework for early stages of the project but is now superseded by a more flexible data pipeline.

          This now stands as a proud achievement that I implemented & deployed a Python OOP Package for a research project.
          `,
        },
        {
          title: `Anatomy of A Document Scanner with OpenCV2`,
          place: `NTU`,
          time: `12/21`,
          summary: `How I explained Computer Vision Document Scanning to the Laymen`,
          desc: `
          Computer Vision is sometimes a mystery, as a school mini-project, I unpacked it and explained it to peers.

          Using a series of contour extractors, filters, thresholds and other OpenCV2 functions, it yields
          rectangular-like boundaries. These are then drawn on the image to illustrate the separation via CV.

          To share my findings, I created & deployed online a Heroku-hosted Django-framework Python App. This allows my
          peers to try out this method with their mobile devices.
          `,
        },
        {
          title: `Vertical Scrolling Rhythm Game Difficulty Estimation`,
          place: `NTU`,
          time: `03/22 ~`,
          summary: `Ever wonder how do people determine a rhythm game level difficulty?`,
          desc: `
          A self-proposed research project under the Research Apprentice Programme (RAP) in NTU. We explore
          machine learning methods to estimate the difficulty of a rhythm game.

          As an avid hobbyist in rhythm gaming, I notice huge research gaps in difficulty estimation of maps. These
          unsatisfactory estimations causes unfair recommendations and bad player rankings.

          In this project, we set to use Deep Neural Networks to solve this issue. We use modern solutions such as
          Google Cloud, BigQuery, Collaborative Filtering and more exciting technologies.

          It's in the early-stages, and I'm working with like-minded international player researchers.
          `,
        },
        {
          title: `glcm-cupy: Open-Source Binned 5-Feature GLCM in CuPy for Computer Vision in CUDA`,
          place: `NTU`,
          link: `https://github.com/Eve-ning/glcm-cupy`,
          time: `02/22 ~`,
          summary: `Gray Level Co-occurence Matrices are an interesting statistical feature, can we implement it in Python efficiently?`,
          desc: `

          Initially implemented in Cython, we re-implemented in GLCM on CUDA through CuPy.

          This has shown excellent initial results in time taken and reliability, yielding almost a 6000x efficiency
          increase, attributed to its in-Python compilation & GPU allocation methods.

          Learning from the Cython implementation mistakes, we employed heavy Unit Testing to ensure correct output.
          This project is still ongoing & has had excellent responses so far from users.
          `,
        },
        {
          title: `glcmbin5: Open Sourced Binned Cython 5 Feature GLCM for Computer Vision in Cython`,
          place: `NTU`,
          link: `https://github.com/Eve-ning/glcmbin5`,
          time: `05/19 - 09/21`,
          summary: `Superseded by glcm-cupy, take a look there!`,
          desc: `
          Optimized GLCM processing of partitioned multispectral images using Cython, ~600 times faster than
          traditional for-loop processing & significant reduction in memory size with optimal memory usage.

          This is achieved using binning before GLCM processing, significantly reducing required GLCM size.
          Furthermore, the entire GLCM is never stored, instead only single GLCM windows are calculated and discarded
          as soon as the required features are calculated.

          This project is now superseded by its CuPy Implementation variant
          `,
        },
        {
          title: `FRModel-Streamlit: FRModel on the cloud.`,
          place: `NTU`,
          time: `11/21 - 06/22`,
          summary: `How would you best explain Computer Vision transformation to someone? Through the cloud!`,
          desc: `
          During the FRModel project, team members were having trouble running the code on various platforms.
          Thus born FRModel-Streamlit, which migrates important CV functions to the cloud, hosted by Streamlit!

          This too acts as an amazing platform to share GLCM implementations!
          `,
        },
        {
          title: `Data Migration Intern`,
          place: `KPMG Singapore`,
          time: `04/19`,
          summary: `How I attempted to migrate millions of MySQL dumped rows into excel`,
          desc: `
          It wasn't easy with my early, primitive knowledge of Python!
          It was a true test of trying to doing the impossible.

          <ul>
            <li>Base Python means no fancy NumPy, Pandas data manipulation, cleaning data through Python lists was a nightmare.</li>
            <li>Ever tried to verify an E-mail? It's very difficult. Furthermore, I had to verify names, phone numbers and more.</li>
            <li>It's 1 TB, considering Python loops, it took hours to run.</li>
          </ul>

          Truth be told, I didn't succeed, they had to outsource this task. Even now, I don't expect myself
          to succeed then, it was a tall order! Through this experience, I knew I wasn't knowledgeable enough;
          this became my motivation to push me to becoming a better developer!
         `,
        },
        {
          title: `Database Administrator`,
          place: `Singapore Police Force`,
          time: `08/17 – 04/19`,
          summary: `How I saved hours of unneeded overtime during my National Service`,
          desc: `
          Old ways of database management don't scale well, making it hard to keep up with exponentially growing data,
          this is further amplified by less-than-perfect database practices.

          Through performing Normalization on the database, I removed anomalies that slowed down data entry,
          data deletion & modification! A single step reduced time taken to juggle data, redirected much time for more
          meaningful tasks. Most importantly, alleviating responsibilities from 5 persons to 1, no more "shifts" to
          enter data at the end of the day.

          To achieve this, I created cleaned & migrated their database system for the Emergency Response Team to a
          MS Access DB. I also further automated reports with SQL & Excel.`,
        },
        {
          title: "'Intro to Python' Workshop",
          place: `NTU MLDA@EEE`,
          time: `03/20`,
          summary: `Python isn't that well adopted into the school curriculum, how did I promote the use of it?`,
          desc: `
          What better way to introduce Python for Data Science than starting off with NumPy & Pandas? Though it's a big
          jump, by simplifying operations and data structures into simple tables, we rid of the code.
          I hosted a 1h30m "Intro to Python" Workshop for 30 undergraduates, going through high-level overviews of
          data manipulation.

          This then transitions to "Learning Machine Learning with PyTorch, Keras & Tensorflow" in subsequent workshops.`,
        },
        {
          title: "Key Speaker",
          place: `ASME IES-NTU`,
          time: `02/21`,
          summary: `Those who already know Python academically, what are the ways to use them practically?`,
          desc: `
          I hosted a 3h workshop on "Advanced Python" for 40 undergraduates.
          I spoke about common practical usages and applications of Python beyond theory and academics.
          Not limited to Python Package Design, IDEs, Best code practices.`,
        },
        {
          title: `My Website: Eve-ning.github.io`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/Eve-ning.github.io`,
          time: `08/21~`,
          summary: `What better way to showcase my work?`,
          desc: `I created my own website hosted by GitHub using Vue.JS & Bootstrap 5 !`,
        },
        {
          title: `reamberPy: Open Sourced Python Package Game Add-on`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/reamberPy`,
          time: `05/20~`,
          summary: `What better ways to promote your hobbies than to give easy access to knowledge?`,
          desc: `
          I play lots of rhythm games, unfortunately, its niche category means there's little (open source) development!

          It aims to solve these problems:
          <ul>
            <li>Can I predict my performance before I play the level?</li>
            <li>How do I change a level to my liking?</li>
            <li>Can I convert a level from a game to another?</li>
          </ul>And many more, It doesn't end at data analysis, science, it plans to build a foundation to answer everything
          data!

          Ultimately, I developed and maintained an open-source Python PyPi package for rhythm-game developers.
          Furthermore, I used modern Python practises such as stubs, dataclasses & metaprogramming, even enabling
          pandas-like operations on levels!

          After a few months of development, it has drawn interest from many developers to kickstart their Python
          journey from this. I'm excited to see what they can develop from this.`,
        },
        {
          title: `ARXScore: Open Sourced Python XGBoost Game Difficulty Prediction`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/ARXScore`,
          time: `06/21 - 02/22`,
          summary: `Is it possible to predict a difficulty of a level through pattern recognition?`,
          desc: `
          Rhythm Game difficulty prediction is difficult, because it's a cross between Time-Series data and Image Data,
          you are to find patterns in time and between dimensions, it's extremely complex.

          I love complex problems, especially those that no one has tried before. Furthermore, I like rhythm games, it's
          a win-win!

          I used Player Time-Series performance & extracted features from Rhythm Game Maps, then I train an XGBoost
          Regression Model to predict future Player Time-Series performance & output a singular descriptor for difficulty.`,
        },
        {
          title: `EveningAzure / EveningHeroku: A Django Web App for reamberPy`,
          place: `GitHub`,
          link: `https://evening-osu.herokuapp.com/analytics/render/`,
          time: `06/21 - 01/22`,
          summary: `What better way to learn Django than to create a project that showcases my reamberPy project?`,
          desc: `
          It's a test project to help me learn Django! It's not planned for much use, but I'm proud of the UI here.`,
        },
        {
          title: `numpy_as_strided_guide: A LaTeX guide for NumPy's as_strided`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/numpy_as_strided_guide`,
          time: `12/20`,
          summary: `NumPy's as_strided works in mysterious ways to reshape data, but how does it work?`,
          desc: `
          Using a LaTeX, I created a guide on NumPy's as_strided to clarify doubts. It's mostly for my own reference,
          personally I think it could be better, but I personally don't see anyone using this practically over wrappers
          like skimage's view_as_windows, view_as_blocks.
          `,
        },
        {
          title: `reamber: Open Sourced C++ Windows UI Game Add-on`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/reamber`,
          time: `12/17 - 04/20`,
          summary: `One of my earliest projects. How did I fare? (Not that well)`,
          desc: `
          Seeing a huge gap in Rhythm Game open source development, I embarked upon creating an application from scratch
          in Qt and C++. Honestly it wasn't that fun, especially when it's one of my first programs, but I definitely
          learnt much here!
          `,
        },
        {
          title: `vsrgtools: Open Sourced R Package`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/vsrgtools`,
          time: `06/19 - 08/19`,
          summary: `Much like reamberPy, I answer the question, how do I manipulate Rhythm Game levels (in R)?`,
          desc: `

          I Developed and maintained an open-source R Package for Rhythm Game Developers. This contains many
          processing tools for maps, including an ad-hoc difficulty calculator & RCpp optimized functions`,
        },
        {
          title: `vsrgtools_ui: Web App Implementation of vsrgtools`,
          place: `GitHub`,
          link: `https://github.com/Eve-ning/vsrgtools_ui`,
          time: `05/19 - 06/19`,
          summary: `Now that I've done vsrgtools, how do I make it accessible for use?`,
          desc: `
          I Uploaded a Web App done in Rshiny to shinyapps.io to demonstrate vsrgtools difficulty parsing.

          It's a nice small project on R, though I personally don't find much motivation to continue down the R route!
          `,
        }
      ],
      skills: {
        programming: {
          Python: ["Data Analytics", "OOP", "Software Dev", "High Performance Code"],
          "Python ML": ["PyTorch", "TensorFlow / Keras", "SKLearn", "cupy (CUDA)"],
          R: ['dplyr', 'ggplot2', 'rshiny'],
          "Data Manipulation": ['Excel', 'MS Access', 'Apps Script', 'Google Sheets'],
          Databases: ['MySQL', 'PostgreSQL', 'Google SQL'],
          Git: ['GitHub', 'GitLab'],
          Cloud: ['Azure', 'Heroku', 'Streamlit', 'Google Cloud', 'AWS'],
          'Web Dev': ["Vue.JS", "RShiny", "Django", "BS 4/5"],
          'C#': ['Unity'],
          'C++': ['Qt', 'Boost'],
          LaTeX: ['Mathcha', 'Tikz', 'Overleaf'],
        },
        other: {
          "Art & Design": {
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
        }
      }
    }
  },
  methods: {
    trim: function (s: string) {
      return s.trim().replaceAll(/(\S)\n/g, '$1</br>')
    }
  }
});
</script>

<style scoped>
</style>
