# brady0127.github.io

Personal CV website of Bin Zhang, built for the INFS 634 final project
(multi-page website, hosted on GitHub Pages).

Live site: https://brady0127.github.io/

## Pages

| Page     | File                           | What is on it                                   |
|----------|--------------------------------|-------------------------------------------------|
| Home     | `index.html`                   | Short bio, research interests, news, education  |
| CV       | `pages/cv.html`                | Two PDF CVs behind tabs, skills, awards         |
| Research | `pages/research.html`          | Publications grouped by year, with a filter     |
| Projects | `pages/projects.html`          | Internship and personal projects as cards       |
| Blog     | `pages/blog.html`              | List of posts, newest first                     |
| Others   | `pages/others.html`            | Photos, hobbies, places in Montréal, contact    |
| (post)   | `pages/posts/sample-post.html` | Template for a single blog post                 |

## Folder structure

```
index.html            home page (must stay in the root for GitHub Pages)
pages/                the other five pages
pages/posts/          one HTML file per blog post
assets/css/style.css  my stylesheet (loaded after Bootstrap)
assets/js/main.js     small plain-JavaScript helpers
assets/img/           images
assets/docs/          the PDF versions of my CV
```

## Built with

- HTML5 and CSS3, written by hand
- Bootstrap 5.3 and Bootstrap Icons (from the CDN) for the grid and components
- Google Fonts: Newsreader (headings) and Inter (body)
- A few lines of plain JavaScript, no framework and no build step

To look at the site locally, open `index.html` in a browser.
