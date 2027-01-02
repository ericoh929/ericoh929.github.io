# ericoh929.github.io

Personal site of Jihwan Oh. Plain Jekyll, built by GitHub Pages on every push. No plugins, no external libraries.

## Updating

Almost everything is data. You rarely need to touch HTML.

| To change | Edit |
| --- | --- |
| Name, role, the large statement, links, photo or graphic | `_data/main_info.yaml` |
| Papers (and the dots in the research map) | `_data/publications.yaml` |
| News items | `_data/news.yaml` |
| Research threads and their one-line summaries | `_data/threads.yaml` |
| Research intro paragraph, education, service | `index.html` |
| Colors, type, spacing | `assets/css/site.css` (tokens are at the top) |

### Adding a paper

Copy an entry in `_data/publications.yaml` and fill it in. `year` and `thread` decide where its dot lands in the research map; `lead: "y"` fills the dot; `selected: "y"` puts it under "Selected". Empty link fields are hidden.

### Adding a CV

Put the PDF at `assets/cv.pdf` and uncomment the `cv:` line in `_data/main_info.yaml`.

## Preview locally

```
gem install jekyll
jekyll serve
```
