# Chengyang Zhang · Academic Homepage

[Visit the homepage](https://chengyang-zhang.github.io/).

## Preview

Open `index.html` directly in a browser, or run the following command from this directory and visit <http://localhost:8000>.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Update the news

Copy an existing entry in `updates.js` and edit the fields.

- `date` accepts `YYYY-MM` or `YYYY-MM-DD`. The newest entries appear first.
- `category` accepts `paper`, `experience`, or `project`.
- `title` is the heading. Add `description` for extra context.
- `link` optionally points to an HTTPS URL or an anchor such as `#paper-spthn`.
- `logo` optionally points to an institution logo in `assets/`.
- For first-author submissions, set `submittedTo` to the journal's full name in place of `title`. Use `link` for the journal homepage.

Edit the introduction, research, experience, and academic service in `index.html`.

## Publish on GitHub Pages

GitHub Pages deploys from `main` at `/ (root)`. Commit updates to `main`, keeping `assets/` and `.nojekyll` at the repository root. Check the deployment under **Settings → Pages**.

## Global visitors

The homepage loads [Flag Counter](https://s05.flagcounter.com/more/L3pQ) on non-local HTTPS addresses. Local and direct file previews show a static map.

Flag Counter infers countries or regions from visitor IP addresses. The map displays aggregate data and may update a few minutes after the statistics page. [Privacy policy](https://flagcounter.com/privacy.html)

## Images and fonts

The homepage portrait is stored in `assets/portrait.webp`. The Instrument Serif and DM Sans font licenses are in `assets/`.

The preview map uses [Natural Earth public-domain land data](https://www.naturalearthdata.com/about/terms-of-use/).

Institution logos are sourced from their official websites.

- [Sun Yat-sen University](https://www.sysu.edu.cn/images/logo1.png)
- [The Hong Kong University of Science and Technology (Guangzhou)](https://www.hkust-gz.edu.cn/wp-content/themes/hkust-gz-official-1207/images/logo-e-blue-2x.png)
- [Curtin University](https://www.curtin.edu.au/wp-content/themes/mimas/src/img/logo-schema.png)
- [South China Agricultural University](https://www.scau.edu.cn/xxbs_17923/list.htm)
- [University of Alberta](https://cdn.ualberta.ca/diversity/5.3.8.0/img/favicon.svg)
