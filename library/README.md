# Shared Bingo Library

The Picture Bingo website reads `library/index.json` from this repository. The index is generated automatically whenever picture files are added, changed, or removed inside a set folder.

## Adding a new Bingo set

1. Open the `library/sets/` folder in GitHub.
2. Create a folder for your new set. Use a short name with lowercase letters and hyphens, such as `spring-animals`.
3. Upload the pictures into that folder. If GitHub's upload page accepts folder drag and drop in your browser, you can upload the whole folder at once. Otherwise, create the folder with **Add file > Create new file**, using a path such as `spring-animals/README.md`, commit it, then open that folder and use **Add file > Upload files** to upload the pictures.
4. Commit the upload to the `main` branch.

The folder name becomes the set name shown on the website. For example, `spring-animals` appears as **Spring Animals**. Image filenames become the picture labels, so use clear filenames such as `baby-rabbit.png` or `red-fox.jpg`.

Supported formats are PNG, JPG, JPEG, GIF, WebP, and AVIF. The GitHub Action automatically rebuilds `library/index.json` after images are added, changed, or removed. Once the action finishes, refresh the Bingo website and the new set will appear in the Bingo Library sidebar.

## Existing sets

Keep each set's pictures together in its own folder under `library/sets/`. The existing Christmas Bingo set is stored in `library/sets/christmas-bingo/`.

The website only reads the generated index and image files. It does not need a GitHub token or a separate database.
