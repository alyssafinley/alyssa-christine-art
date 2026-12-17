# Alyssa Christine Art

Original colored-pencil pet portraits, drawn by hand.

## Preview locally

From the repository directory, run:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/>. To preview the site under a project-style
subdirectory, start the server from the directory above this repository:

```sh
cd ..
python3 -m http.server 8000
```

Then open <http://localhost:8000/alyssa-christine-art/>. The site uses
page-relative asset and navigation URLs, so it also works when published at a
GitHub Pages project URL.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**,
select the `main` branch and `/(root)` folder, then save. GitHub Pages will
publish the static HTML site; no build step or package installation is needed.

Cormorant Garamond and Lato are self-hosted under `fonts/` and use their
included SIL Open Font Licenses. Georgia and Arial are the CSS fallback fonts.
