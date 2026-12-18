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

## Schwarzman College visitor guide

The standalone Chinese visitor guide is at `/schwarzman-visit/`. Edit
`schwarzman-visit.html` for the text, `assets/css/schwarzman-visit.css` for styling,
and `assets/js/schwarzman-map.js` for map interactions and points of interest.
It has no link from the academic homepage and uses its own layout and styles.

The map-first interface adapts the interaction pattern of
[Campus Maps](https://github.com/chriscerie/campus-maps). It uses locally vendored
MapLibre GL JS 5.6.1 instead of Mapbox, with no token, backend, or live tile requests.
The original project's accounts, comments, and moderation features are not included.

`assets/data/tsinghua-campus.geojson` contains actual OpenStreetMap roads, buildings,
water and green areas. Data is WGS84, downloaded on 2026-12-15 from the OSM API
for bounds `116.315,39.993,116.334,40.014`, and distributed under ODbL 1.0.
Keep the visible OpenStreetMap attribution. See `assets/data/README.md` for sources.
Markers identify buildings and gates, not confirmed visitor doors or reserved parking.
There is no turn-by-turn route overlay; the sidebar provides the visit sequence.
Travel times are planning estimates, not measured or live navigation results.

Two photo placeholders remain under “认路照片”: the parking surroundings and the
confirmed college visitor entrance. Put photos under `assets/img/schwarzman/`
and replace the `.photo-placeholder` elements with images and descriptive alt text.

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
