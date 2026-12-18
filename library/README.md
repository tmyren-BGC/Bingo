# Shared Bingo Library

The Picture Bingo website reads `library/index.json` from this repository. The index is generated automatically whenever picture files are added, changed, or removed inside a set folder.

## Adding a new Bingo set

1. Open the `library/sets` folder in GitHub.
2. Choose **Add file**, then **Create new file**.
3. In the filename box, enter a folder name followed by a slash and a filename, for example `spring-animals/placeholder.txt`. GitHub creates the folder when you commit the file. You can delete the placeholder afterward, or use the folder upload option if available.
4. Upload or add all the pictures inside that folder. You can also use GitHub's upload files page and drag in the image files.
5. Commit the changes to the `main` branch.

Use a short folder name with lowercase letters and hyphens, such as `spring-animals`. The folder name becomes the set name shown on the website. Image filenames become the picture labels. Supported formats are PNG, JPG, JPEG, GIF, WebP, and AVIF.

The GitHub Action automatically rebuilds `library/index.json` after the upload. Once that action finishes and GitHub Pages updates, refresh the Bingo website and the new set will appear in the Bingo Library sidebar.

## Existing sets

Keep each set's pictures together in its own folder under `library/sets/`. The existing Christmas Bingo set is stored in `library/sets/christmas-bingo/`.

The website only reads the generated index and image files. It does not need a GitHub token or a separate database.
