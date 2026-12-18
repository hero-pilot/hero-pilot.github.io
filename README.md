# Bunker

A small pixel-art blog with a day/night looping home page, a posts journal, and an about page — built as a plain static site (no build step, no backend) so it's ready for GitHub Pages.

## File structure

```
bunker-blog/
├── index.html      ← Home (the looping scroll scenes)
├── posts.html      ← Journal list
├── about.html      ← About page
├── css/style.css   ← All styling (palette + fonts are documented at the top)
└── js/
    ├── site.js        ← Nav injection, floating music widget, infinite scroll, post rendering
    └── posts-data.js  ← Your posts live here
```

## Deploying to GitHub Pages

1. Create a new GitHub repository (e.g. `bunker-blog`).
2. Push the contents of this folder to the repo's root on the `main` branch.
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
5. After a minute or two, your site is live at `https://<your-username>.github.io/bunker-blog/`.

## Adding a new post

Open `js/posts-data.js` and add a new object to the **top** of the `POSTS` array:

```js
{
  id: 'a-unique-id-no-spaces',
  title: 'Your Post Title',
  date: '2026-03-01',
  excerpt: 'A one- or two-line teaser shown before "Read more".',
  content: `Your full post text.

  Separate paragraphs with a blank line like this.`
}
```

Commit and push — no build step needed.

## Swapping the floating music player

The embed lives in `js/site.js`, inside `injectMusicWidget()`. Replace the `iframe`'s `src` with any SoundCloud or Spotify embed URL to change the track — it'll keep floating bottom-right across every page.

## Filling in placeholder text

Every `[bracketed line]` in `index.html`, `about.html`, and the sample posts in `posts-data.js` is a placeholder — search for `[` to find them all and swap in your own words.

## Customizing the look

All colors and fonts are CSS variables at the top of `css/style.css` — change `--dawn`, `--day`, `--dusk`, `--night`, `--grass`, `--wood`, etc. to retheme the whole site in one place.
