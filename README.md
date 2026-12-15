# brady0127.github.io

Personal website of Bin Zhang.

Live site: https://brady0127.github.io/

## Pages

| Page     | File                           | What is on it                                                |
|----------|--------------------------------|--------------------------------------------------------------|
| Home     | `index.html`                   | Photo and bio, research interests, news, research, education |
| CV       | `pages/cv.html`                | Research CV and resume (PDF) behind two tabs, skills, tools, languages, awards |
| Research | `pages/research.html`          | Research projects grouped by year, with a filter             |
| Projects | `pages/projects.html`          | Internships and course / personal projects as cards          |
| Blog     | `pages/blog.html`              | Latest post, earlier posts, sidebar                          |
| Others   | `pages/others.html`            | Photo carousel, hobbies, cities I have been to, contact form |
| (posts)  | `pages/posts/*.html`           | The blog posts, one file each                                |

## Folder structure

```
index.html            home page (must stay in the root for GitHub Pages)
pages/                the other five pages
pages/posts/          one HTML file per blog post
assets/css/style.css  my stylesheet (loaded after Bootstrap)
assets/js/theme.js    picks light or dark before the page is drawn
assets/js/main.js     small plain-JavaScript helpers (theme button, typed
                      logo, footer year, back-to-top, filter, contact form)
assets/img/           portrait, site icon and the photos for the carousel
assets/docs/          Bin_Zhang_Research_CV.pdf and Bin_Zhang_Resume.pdf
```

## Built with

- HTML5 and CSS3, written by hand
- Bootstrap 5.3.3 and Bootstrap Icons 1.11.3 (from the CDN) for the grid and
  components
- Fonts: Source Sans 3 from Google Fonts for text; headings in Times New
  Roman, with Tinos from Google Fonts as the fallback
- Light and dark theme, switched with the button in the header
- A few lines of plain JavaScript, no framework and no build step

To look at the site locally, open `index.html` in a browser.
