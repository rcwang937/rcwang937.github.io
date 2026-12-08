# rcwang937.github.io

Personal academic homepage of Ruichen Wang, live at <https://rcwang937.github.io/>.

Built with Jekyll and the [Minimal Light](https://github.com/yaoyao-liu/minimal-light) theme (CC0-1.0). The previous al-folio version of this site is kept on the `al-folio-backup` branch.

## Edit this site

| What | File |
| --- | --- |
| Name, position, affiliation, email, social links | `_config.yml` |
| About Me, Research Interests, News | `index.md` |
| Publications | `_data/publications.yml` |
| Profile photo | `assets/img/avatar.jpg` |
| CV | `assets/files/cv.pdf` |
| Tab icon | `assets/img/favicon.png` |
| Colors and layout | `_sass/minimal-light-variables.scss`, `_sass/minimal-light.scss` |

Use lowercase file names (`photo.jpg`, not `photo.JPG`): GitHub's servers treat them as different files.

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000/>.

## Publish

```bash
git add -A
git commit -m "Describe the change"
git push origin main
```

GitHub Pages rebuilds the site from the `main` branch in a minute or two.
