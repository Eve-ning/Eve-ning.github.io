const experiences = [{
    title: `Information Extraction of Carton Labels`,
    place: `IMDA`,
    time: `01/22 - 06/22`,
    badges: [`Internship`, `Computer Vision`, 'Natural Language Processing'],
    summary: `Information Extraction of carton labels. Using SOTA CV technologies, we achieved 70% F1 against AWS' 55%!`,
    desc: `
          On top of scanning documents, detecting & understanding shipping labels is in high demand in Singapore Small-to-medium enterprises (SMEs).

          This project aims to deploy an open-source solution rivaling SOTA algorithms for box label information extraction on portable devices.

          Participating in an agile team, I developed the back-end Python OOP architecture and CI/CD Testing pipelines for CV + NLP evaluation on GitLab. Furthermore, researched on CV (with KVP) with PaddleOCR & AWS Textract.

          We successfully deployed a scalable, maintainable architecture that is able to <b>surpass AWS' performance in our in-house dataset by having a better AUC-ROC.</b>
          `,
}, {
    title: `glcm-cupy: Open-Sourced High Performance Binned 5-Feature GLCM in CuPy for Computer Vision in CUDA`,
    place: `NTU`,
    link: `https://github.com/Eve-ning/glcm-cupy`,
    time: `02/22 ~`,
    badges: [`High Performance Algorithm`, `CUDA`, `Computer Vision`],
    summary: `Gray Level Co-occurence Matrices are an interesting statistical feature, can we implement it in Python efficiently through CUDA?`,
    desc: `

          Initially implemented in Cython, we re-implemented in GLCM on CUDA through CuPy.

          This has shown excellent initial results in time taken and reliability, yielding almost a 6000x efficiency increase, attributed to its in-Python compilation & GPU allocation methods.

          Learning from the Cython implementation mistakes, we employed heavy Unit Testing to ensure correct output. This project is still ongoing & has had excellent responses so far from users.
          `,
}, {
    title: `Anatomy of A Document Scanner with OpenCV2`,
    place: `NTU`,
    time: `12/21`,
    summary: `How I explained Computer Vision Document Scanning to the Laymen`,
    badges: [`Cloud Computing`, `Image Processing`, `Show & Tell`],
    link: `https://www.overleaf.com/read/kbsbctmvyhwh`,
    desc: `
          Computer Vision is sometimes a mystery, as a school mini-project, I unpacked it and explained it to peers.
          (I got an A+!)

          Using a series of contour extractors, filters, thresholds and other OpenCV2 functions, it yields rectangular-like boundaries. These are then drawn on the image to illustrate the separation via CV.

          To share my findings, I created & deployed online a Heroku-hosted Django-framework Python App. This allows my peers to try out this method with their mobile devices.
          `,
}, {
    title: `Vertical Scrolling Rhythm Game Difficulty Estimation`,
    place: `NTU`,
    time: `03/22 ~`,
    summary: `Ever wonder how do people determine a rhythm game level difficulty?`,
    badges: [`Game Research`, `Collaborative Filtering`, `Self-Driven Research`],
    link: `https://github.com/Eve-ning/opal`,
    desc: `
          A self-proposed research project under the Research Apprentice Programme (RAP) in NTU. We explore machine learning methods to estimate the difficulty of a rhythm game.

          As an avid hobbyist in rhythm gaming, I notice huge research gaps in difficulty estimation of maps. These unsatisfactory estimations causes unfair recommendations and bad player rankings.

          In this project, we set to use Deep Neural Networks to solve this issue. We use modern solutions such as Google Cloud, BigQuery, Collaborative Filtering and more exciting technologies.

          It's in the early-stages, and I'm working with like-minded international player researchers.
          `,
}, {
    title: `My Website: Eve-ning.github.io`,
    place: `GitHub`,
    link: `https://github.com/Eve-ning/Eve-ning.github.io`,
    time: `08/21~`,
    badges: [`Vue`, `Web Design`],
    summary: `What better way to showcase my work?`,
    desc: `I created my own website hosted by GitHub using Vue.JS & Bootstrap 5 !`,
}, {
    title: `reamberPy: Open Sourced Python Package Game Add-on`,
    place: `GitHub`,
    link: `https://github.com/Eve-ning/reamberPy`,
    time: `05/20~`,
    badges: [`Python Packaging`, `Multi-Game Level Editor`, `Game Analytics Tool`],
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

          Ultimately, I developed and maintained an open-source Python PyPi package for rhythm-game developers. Furthermore, I used modern Python practises such as stubs, dataclasses & metaprogramming, even enabling pandas-like operations on levels!

          After a few months of development, it has drawn interest from many developers to kickstart their Python
          journey from this. I'm excited to see what they can develop from this.`,
}, {
    title: "Multispectral Computer Vision for Tree Species Classification",
    place: "NTU",
    link: `https://github.com/Eve-ning/FRModel`,
    position: `Research Assistant`,
    time: `08/20 – Now`,
    badges: [`Software Engineering`, `Image Processing`, `Python Packaging`],
    summary: `How I supported a CV Research Project by deploying a Utility Package`,
    desc: `
          Working with oddly formatted data brings forth many consistency issues, especially if it's in an uncommon format like 3D LiDAR data and 2D Spectrogram GEOTIFF tree images.

          Foreseeing challenges for the data scientists to load & preprocess the data, I created & deployed a Python Package on PyPi that abstracts common transformations.

          The data scientists adopted this framework for early stages of the project but is now superseded by a more flexible data pipeline.

          This now stands as a proud achievement that I implemented & deployed a Python OOP Package for a research project.
          `,
}, {
    title: `Data Migration Intern`,
    place: `KPMG Singapore`,
    time: `04/19`,
    badges: [`Excel`, `Python`, `Data Wrangling`],
    summary: `How I attempted to migrate millions of MySQL dumped rows into excel`,
    desc: `
          It wasn't easy with my early, primitive knowledge of Python!
          It was a true test of trying to do the impossible.

          <ul>
            <li>Base Python means no fancy NumPy, Pandas data manipulation, cleaning data through Python lists was a nightmare.</li>
            <li>Ever tried to verify an E-mail? It's very difficult. Furthermore, I had to verify names, phone numbers and more.</li>
            <li>It's 1 TB, considering Python loops, it took hours to run.</li>
          </ul>

          Truth be told, I didn't succeed, they had to outsource this task. Even now, I don't expect myself to succeed then, it was a tall order! Through this experience, I knew I wasn't knowledgeable enough; this became my motivation to push me to becoming a better developer!
         `,
}, {
    title: `Database Administrator`,
    place: `Singapore Police Force`,
    time: `08/17 – 04/19`,
    badges: [`Databases`, `Excel`, `Automation`],
    summary: `How I saved hours of unneeded overtime during my National Service`,
    desc: `
          Old ways of database management don't scale well, making it hard to keep up with exponentially growing data, this is further amplified by less-than-perfect database practices.

          Through performing Normalization on the database, I removed anomalies that slowed down data entry, data deletion & modification! A single step reduced time taken to juggle data, redirected much time for more meaningful tasks. Most importantly, alleviating responsibilities from 5 persons to 1, no more "shifts" to enter data at the end of the day.

          To achieve this, I created cleaned & migrated their database system for the Emergency Response Team to a MS Access DB. I also further automated reports with SQL & Excel.`,
}, {
    title: "'Intro to Python' Workshop",
    place: `NTU MLDA@EEE`,
    time: `03/20`,
    badges: [`Mentoring`, `Workshop`],
    summary: `Python isn't that well adopted into the school curriculum, how did I promote the use of it?`,
    desc: `
          What better way to introduce Python for Data Science than starting off with NumPy & Pandas? Though it's a big jump, by simplifying operations and data structures into simple tables, we rid of the code. I hosted a 1h30m "Intro to Python" Workshop for 30 undergraduates, going through high-level overviews of data manipulation.

          This then transitions to "Learning Machine Learning with PyTorch, Keras & Tensorflow" in subsequent workshops.`,
}, {
    title: "Key Speaker",
    place: `ASME IES-NTU`,
    time: `02/21`,
    badges: [`Mentoring`, `Workshop`],
    summary: `Those who already know Python academically, what are the ways to use them practically?`,
    desc: `
          I hosted a 3h workshop on "Advanced Python" for 40 undergraduates.
          I spoke about common practical usages and applications of Python beyond theory and academics.
          Not limited to Python Package Design, IDEs, Best code practices.`,
}, {
    title: `reamber: Open Sourced C++ Windows UI Game Level Editor Add-on`,
    place: `GitHub`,
    link: `https://github.com/Eve-ning/reamber`,
    time: `12/17 - 04/20`,
    badges: [`Game Level Editor Tool`, `Qt`, `C++`],
    summary: `One of my earliest projects. Now one of the popular supplementary tools used for a game's editor?`,
    desc: `
          Seeing a huge gap in Rhythm Game open source development, I embarked upon creating an application from scratch in Qt and C++. It's one of my first programs, I definitely learnt much here!

          Now it has seen much popularity from users using it for level creation, amassing 20+ GitHub Stars :)
          `,
}, {
    title: `FRModel-Streamlit: FRModel on the cloud.`,
    place: `NTU`, // link: `https://eve-ning-frmodel-streamlit-streamlit-run-0e3y1z.streamlitapp.com/`,
    time: `11/21 - 06/22`,
    badges: [`Cloud Computing`, `Streamlit`, `Computer Vision`],
    summary: `How would you best explain Computer Vision transformation to someone? Through the cloud!`,
    desc: `
          During the FRModel project, team members were having trouble running the code on various platforms.
          Thus born FRModel-Streamlit, which migrates important CV functions to the cloud, hosted by Streamlit!

          This too acts as an amazing platform to share GLCM implementations!
          `,
}, {
    title: `numpy_as_strided_guide: A LaTeX guide for NumPy's as_strided`,
    place: `GitHub`,
    link: `https://github.com/Eve-ning/numpy_as_strided_guide`,
    time: `12/20`,
    badges: [`Documentation`, `LaTeX`, `Algorithm`],
    summary: `NumPy's as_strided works in mysterious ways to reshape data, but how does it work?`,
    desc: `
          Using a LaTeX, I created a guide on NumPy's as_strided to clarify doubts. It's mostly for my own reference, personally I think it could be better, but I personally don't see anyone using this practically over wrappers like skimage's view_as_windows, view_as_blocks.
          `,
}, {
    title: `vsrgtools: Open Sourced R Package`,
    place: `GitHub`,
    link: `https://github.com/Eve-ning/vsrgtools`,
    time: `06/19 - 08/19`,
    badges: [`R Packaging`, `Game Level Editor`],
    summary: `Much like reamberPy, I answer the question, how do I manipulate Rhythm Game levels (in R)?`,
    desc: `

          I Developed and maintained an open-source R Package for Rhythm Game Developers. This contains many processing tools for maps, including an ad-hoc difficulty calculator & RCpp optimized functions`,
}, {
    title: `vsrgtools_ui: Web App Implementation of vsrgtools`,
    place: `GitHub`,
    link: `https://github.com/Eve-ning/vsrgtools_ui`,
    time: `05/19 - 06/19`,
    badges: [`R Packaging`, `Cloud Computing`, `Game Level Editor`],
    summary: `Now that I've done vsrgtools, how do I make it accessible for use?`,
    desc: `
          I Uploaded a Web App done in Rshiny to shinyapps.io to demonstrate vsrgtools difficulty parsing.

          It's a nice small project on R, though I personally don't find much motivation to continue down the R route!
          `,
}]

export default experiences;