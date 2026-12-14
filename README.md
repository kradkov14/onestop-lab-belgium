# OneSTOP Living Lab website

A static website for one OneSTOP Living Lab, hosted free on GitHub Pages and edited with [Pages CMS](https://app.pagescms.org).

## Editing the site

1. Open the invitation e-mail from Pages CMS and sign in with your e-mail address (no GitHub account needed).
2. **Lab details** (top of the left menu): lab logo and the contact e-mail used by the “Get involved” button.
3. Every language of the site has its own group in the left menu, with the same five entries:
   - **Home page**: heading, header image, introduction, main text, key facts, highlight cards, photo gallery and the “Get involved” section.
   - **About page**: three tabs: background (text and photo), organisations involved (name, logo, description, website) and up to three tested technologies (text and photo).
   - **News**: add, edit or delete news items.
   - **Resources page**: sections of links and uploaded documents (newsletters, campaigns, ID guides…).
   - **Menu, footer and other texts**: every fixed text on the site (menu labels, buttons, footer, EU funding statement), so the whole site can be translated.
4. Click **Save**. The live site updates in about a minute.

Photos: upload JPG or PNG files, ideally 1600–2400 px wide and under 1 MB each. Documents: PDF, Word, Excel or ZIP.

You can change all texts, images, news and resources. The design, colours, page structure and menu order are part of the OneSTOP template and cannot be changed from Pages CMS.

## Files

| Path | What it is | Editable in Pages CMS |
| --- | --- | --- |
| `index.md`, `about.md`, `resources.md` | Pages in the first language | yes |
| `<language>/index.md`, … | The same pages in the other language (e.g. `fr/`) | yes |
| `_posts/`, `<language>/_posts/` | News items per language | yes |
| `_data/text/<language>.yml` | Menu, footer and other fixed texts | yes |
| `_data/lab.yml` | Logo and contact e-mail | yes |
| `images/`, `files/` | Uploaded images and documents | yes |
| `.pages.yml` | Pages CMS form definition | no |
| `_layouts/`, `_includes/`, `assets/`, `news/index.md` | Template and design | no |
| `_config.yml`, `CNAME` | Technical settings, languages and domain | no |

The template, `_config.yml` and `.pages.yml` are generated from the shared OneSTOP Living Lab template by the OneSTOP team; change them there, not in this repository.

## Preview locally (developers)

```bash
docker run --rm -p 4000:4000 -e PAGES_REPO_NWO=owner/repo -v "$PWD:/srv/site" -w /srv/site ruby:3.3 \
  bash -c 'bundle install && bundle exec jekyll serve --host 0.0.0.0'
```

Then open http://localhost:4000.

See [HANDOVER.md](HANDOVER.md) for taking over hosting after the OneSTOP project ends.
