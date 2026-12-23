# Eden & Thread

The website at https://edenthread.org: outfit collages with links to natural, good quality clothing.
Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser to see it.
Every push to `main` is published by GitHub Pages.

| To change | Edit |
| --- | --- |
| Collages and Amazon links | `js/collages-data.js` (pictures go in `assets/images/`) |
| Pages in the menu | `js/components/site-nav.js` |
| Cloud video | `js/components/cloud-sky.js` |
| Colours and fonts | `css/base.css` |
| Button style | `css/buttons.css` |
| Title area | `css/hero.css` |
| Home page text | `index.html` |

To add a season, copy `winter.html`, change its texts and `data-season`, then add it to the menu file and to `js/collages-data.js`.
