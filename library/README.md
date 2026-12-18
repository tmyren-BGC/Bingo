# Shared Bingo Library

The Picture Bingo website reads `library/index.json` from this repository. Anyone can load these shared sets from the website. No separate database or backend is needed.

## Adding a new set

1. Create a folder under `library/sets/` using a short lowercase ID with hyphens, such as `spring-animals`.
2. Upload the pictures into that folder. JPG, PNG, GIF, and WebP images are supported.
3. Add an entry to the `sets` array in `library/index.json`.

Example:

```json
{
  "version": 1,
  "sets": [
    {
      "id": "spring-animals",
      "name": "Spring Animals",
      "description": "Animals commonly seen in spring",
      "images": [
        { "name": "Rabbit", "src": "sets/spring-animals/rabbit.png" },
        { "name": "Robin", "src": "sets/spring-animals/robin.jpg" }
      ]
    }
  ]
}
```

The `id` should match the folder name under `sets`. Each image needs a display `name` and a `src` path relative to this `library` folder. The display name is shown on the Bingo board. Keep filenames simple and descriptive.

The website reads the index and downloads the selected pictures when a set is loaded. Changes become available after GitHub Pages and the browser cache refresh.
