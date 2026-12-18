# Shared Bingo Library

The Picture Bingo website reads the shared library from `library/index.json` in this repository. Anyone can load these sets from the website. The library is maintained in GitHub, so no separate database or backend is needed.

## Adding a set

1. Create a folder under `library/sets/`, using a short lowercase ID such as `animals`.
2. Upload the images for that set into the folder.
3. Add an entry to the `sets` array in `library/index.json`.

Example:

```json
{
  "version": 1,
  "sets": [
    {
      "id": "animals",
      "name": "Animals",
      "description": "Common animals",
      "images": [
        { "name": "Cat", "src": "sets/animals/cat.jpg" },
        { "name": "Dog", "src": "sets/animals/dog.jpg" }
      ]
    }
  ]
}
```

Image paths in `src` are relative to the `library` folder. Supported image formats include JPG, PNG, GIF, and WebP. Keep image names descriptive because they appear on the Bingo board.

The website downloads the selected images when a set is loaded. Updates to the GitHub library become available after GitHub Pages and the browser cache refresh.
