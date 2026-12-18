/* ==========================================================================
   Add new posts by adding a new object to the top of this array.
   Fields: id (unique, no spaces), title, date (YYYY-MM-DD), excerpt, content.
   content supports multiple paragraphs — separate them with a blank line.
   ========================================================================== */

const POSTS = [
  {
    id: 'sample-post-three',
    title: '[Sample] A Third One',
    date: '2026-01-20',
    excerpt: 'Keep adding entries to this array to publish new posts.',
    content: `Add as many posts as you like — just copy this object's shape above it in the array and fill in id, title, date, excerpt, and content.

Newest posts should go at the top of the POSTS array so they show up first.`
  },
  {
    id: 'sample-post-two',
    title: '[Sample] Another Post Title',
    date: '2026-01-10',
    excerpt: 'Another short placeholder excerpt goes here…',
    content: `This is placeholder content for your second post. Edit it directly in js/posts-data.js — no build step needed.`
  },
  {
    id: 'welcome-to-bunker',
    title: '[Sample] Welcome to Bunker',
    date: '2026-01-01',
    excerpt: 'Replace this with a short teaser for your first real post…',
    content: `Replace this paragraph with your actual post content.

You can use as many paragraphs as you like — just leave a blank line between them.`
  }
];
