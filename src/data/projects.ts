export interface Project {
    link: string;
    title: string;
    body: string;
    footer: string;
}

export const MAJOR_PROJECTS: Project[] = [
    {
        link: "https://github.com/Eve-ning/FRModel",
        title:
            'FRModel <i class="bi bi-github"></i> <i class="fab fa-python"></i>',
        body: `<p>My current research project. Using unmanned drone data to
              classify trees. The data consists of 2D Multi-spectral & 3D Point Cloud data,
              we estimate tree health as much as possible.</p>

              <p>My main contribution is to create a unifying package for team researchers,
               and also contributing to experiments.</p>

              <p><i>The first phase of the project ended in <b>June 2021.</b></i></p>`,
        footer: `<p>Languages: Python.<br/>
                   Wiki Framework: Sphinx</p>`,
    },
    {
        link: "https://github.com/Eve-ning/reamber",
        title: 're:amber <i class="bi bi-github"></i> C++, C',
        body: `<p>An osu! SV/BPM mapping tool that evolved from CLI to a GUI tool.</p>
               <p>Dusting off this ancient artifact of a program, I recreated re:amber using
               a more flexible framework Qt. </p>
               <p>It has a long history and one of the main reasons why I program.</p>
               <p>Currently, <span class="font-monospace">re:amberPy</span> is being developed.</p>`,
        footer: `<p>Languages: C, C++.<br/>
                   Framework: Qt</p>`,
    },
    {
        link: "https://github.com/Eve-ning/reamberPy",
        title:
            're:amberPy <i class="bi bi-github"></i> <i class="fab fa-python"></i>',
        body: `<p>This is a <b>Python</b> package expected to cover most VSRG formats,
               including: <span class="font-monospace">.osu .sm .ojm .bms .qua</span></p>
               <p>The aim is to create an <b>open-source</b> library that VSRG
               programmers use to improve their Python skills while enjoying the game.</p>
               <p>This is still under developement.</p>`,
        footer: `<p>Languages: Python.<br/>
                   Wiki Framework: Sphinx</p>`,
    },
    {
        link: "https://evening-osu.herokuapp.com/analytics/render/",
        title: `Django - re:amberPy <i class="bi bi-github"></i>\n
                  <i class="fab fa-python"></i> <i class="fab fa-bootstrap"></i> <i class="fab fa-html5"></i>\n
                  <i class="fas fa-cloud"></i>`,
        body: `<p>Using Django, I pivot off of <span class="font-monospace">re:amberPy</span>
               to create an online tool hosted by Heroku.</p>`,
        footer: `<p>Languages: Python, HTML, CSS, JS.<br/>
                   Framework: Django, Bootstrap</p>`,
    },
];

export const MINOR_PROJECTS: Project[] = [
    {
        link: "https://github.com/Eve-ning/ppshift",
        title: 'ppshift <i class="bi bi-github"></i> <i class="fab fa-python"></i>',
        body: `<p>The most controversial project.</p>
               <p>Plots the difficulty by the approach you take towards difficulty.</p>
               <p>Best described in the <b>README</b>.</p>`,
        footer: `<p>Languages: Python.<br/>
                   Wiki Framework: Sphinx</p>`,
    },
    {
        link: "https://github.com/Eve-ning/vfx-suite",
        title: 'vfx-suite <i class="bi bi-github"></i> <i class="fab fa-python"></i>',
        body: `<p>A personal suite of scripts to automate tedious stuff in Vegas Pro.</p>`,
        footer: `<p>Languages: Python.</p>`,
    },
    {
        link: "https://github.com/Eve-ning/Starside",
        title: 'Starside <i class="bi bi-github"></i> <i class="fab fa-python"></i>',
        body: `<p>An old project with an ex-partner to detect and synchronize star constellations in 2 images.</p>
               <p>It's a relic, but it still works.</p>`,
        footer: `<p>Languages: Python.</p>`,
    },
    {
        link: "",
        title: 'gimmick.py <i class="bi bi-github"></i> <i class="fab fa-python"></i>',
        body: `<p>osu!mania Ranked Scores Tracker.</p>
               <p>Uses Selenium to scrape scores from osu! profiles.</p>`,
        footer: `<p>Languages: Python.</p>`,
    },
];
