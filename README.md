# Shadow Generation for Composite Images — CS 566

A static research project webpage for Jayanth Balu and Vedant Patel, University of Wisconsin–Madison, Fall 2026. It uses only HTML, CSS, and JavaScript and can be served directly by GitHub Pages.

## View locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000/`.

## Publish with GitHub Pages

Push these files to the `main` branch. In the GitHub repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. All internal files use relative paths so the site works at a repository subpath.

## Add the presentation video

Set `PRESENTATION_VIDEO_URL` near the top of `script.js` to a YouTube or Vimeo watch URL, or a relative path such as `assets/videos/presentation.mp4`. For a local video, create `assets/videos/`, add the file, and commit it. The page embeds the video in its **Presentation video** section. Until a URL is set, it displays a clearly labeled placeholder.

## Materials still needed

- Final presentation slides or a link. Add them to `documents/` or update the Materials section in `index.html`.
- The project’s own source code, executable notebook, dependencies, and reproduction instructions. Add these under `code/` when available, then replace the pending Materials item with real download links. The official SGDiffusion repository is cited as the upstream baseline only.
- Final evaluation results, figures, and any completed GPSDiffusion literature review, if these exist. Current results are limited to the one-image midterm case study; update the site only from verified project materials.

The proposal and midterm PDFs are in `documents/`. The comparison figure extracted from the midterm report is in `assets/figures/`.
