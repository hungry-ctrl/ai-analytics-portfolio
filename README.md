# Tyler K. Badame: data analytics portfolio

A static portfolio site for a data analyst specializing in business intelligence, marketing analytics and AI automation. Its featured project is Investment Coach, an AI-assisted analytics and decision-support system built by directing Claude Code.

**Live site:** https://hungry-ctrl.github.io/ai-analytics-portfolio/

- `index.html`: the portfolio home page (experience and skills, interactive demo, case studies, featured project, test results, BI and marketing analytics, projects, about, contact).
- `technical.html`: the full technical documentation for the featured project (architecture, workflow steps with prompt and instruction excerpts, reviews, quality records, incidents, outputs, status).
- `assets/files/Tyler_Badame_Resume.pdf`: a one-page resume (public version, without a phone number).
- `assets/js/site.js`: navigation, the charts (drawn from the numbers embedded in the file), redirects for older section links, and the optional video slot.
- `assets/js/demo.js`: a labeled simulation of the validator, using synthetic data.

This repository holds only the public site. The project it describes lives in a separate private repository. Its code, data and configuration are not included here. Excerpts are sanitized, and every synthetic example is labeled. There is no build step and there are no frameworks, trackers, cookies or third-party requests.

**Adding a project:** in `index.html`, copy an `<article class="project-card">` in the Projects section and fill it in. Keep the "Planned" tag until the project is finished.

**Adding the video walkthrough:** set `data-video-src` on the `#walkthrough` section in `index.html` to a YouTube (`https://www.youtube-nocookie.com/embed/...`) or Vimeo (`https://player.vimeo.com/video/...`) embed URL, or to a video file in this repository (`.mp4` or `.webm`). While it's empty, the section and its menu link stay hidden.

Contact: tylerbadame@me.com · https://www.linkedin.com/in/tylerbadame
