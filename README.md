# Shadow Generation for Composite Images — CS 566

A static research project webpage for Jayanth Balu and Vedant Patel, University of Wisconsin–Madison, Fall 2026. It uses plain HTML and CSS and can be served directly by GitHub Pages.

## View locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000/`.

## Publish with GitHub Pages

Push these files to the `main` branch. In the GitHub repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. All internal files use relative paths so the site works at a repository subpath.

## Presentation recording

The page embeds `assets/videos/presentation.mp4` with the browser's native video player. The original screen recording is kept outside the repository because it exceeds GitHub's per-file size limit. To replace the video, replace the MP4 or edit the `<video>` element in `index.html`.

## Colab notebook

`code/SGDiffusion_Colab.ipynb` is the supplied notebook. The site embeds a static rendering at `code/SGDiffusion_Colab.html` and offers the original notebook for download or opening in Colab. `code/project-source.zip` is the notebook's embedded source bundle; all 12 files were checked against the hashes stored in the notebook. Running the notebook requires the official SGDiffusion checkpoint and DESOBAv2 archive, as described in its first cells.

## Materials still needed

- The official checkpoint and dataset archive required to rerun the notebook are not included in this repository; obtain them from the upstream SGDiffusion project.
- Any completed GPSDiffusion literature review or fuller evaluation report, if these exist. The final presentation supplies mean results for 20 held-out test images; update the site only from verified project materials.

The proposal and midterm PDFs and final presentation PPTX are in `documents/`. Figures extracted from the midterm report and presentation are in `assets/figures/`.
