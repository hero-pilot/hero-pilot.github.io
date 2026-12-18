/* ==========================================================================
   BUNKER — shared site behavior: nav injection, floating music widget,
   infinite looping scroll on the home page, and the posts accordion.
   ========================================================================== */

(function () {
  const NAV_LINKS = [
    { href: 'index.html', label: 'Home' },
    { href: 'posts.html', label: 'Posts' },
    { href: 'about.html', label: 'About' },
  ];

  function currentPage() {
    const path = window.location.pathname.split('/').pop();
    return path === '' ? 'index.html' : path;
  }

  function injectNav() {
    const mount = document.getElementById('site-nav');
    if (!mount) return;
    const page = currentPage();
    const links = NAV_LINKS.map((link) => {
      const active = page === link.href;
      return `<a href="${link.href}" class="nav-link${active ? ' is-active' : ''}">${link.label}</a>`;
    }).join('');
    mount.innerHTML = `
      <div class="nav-inner">
        <span class="nav-logo">BUNKER</span>
        <nav class="nav-links">${links}</nav>
      </div>
    `;
  }

  // Replace the iframe src below to swap the floating track/playlist later.
  function injectMusicWidget() {
    const mount = document.getElementById('music-widget');
    if (!mount) return;
    mount.innerHTML = `
      <div class="music-panel" id="music-panel">
        <div class="music-panel-header">
          <span>NOW PLAYING</span>
          <button class="music-close" id="music-close" aria-label="Minimize player">_</button>
        </div>
        <iframe class="music-frame" width="100%" height="166" scrolling="no" frameborder="no"
          allow="autoplay; encrypted-media"
          src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A1775015598&color=%235c8471&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false">
        </iframe>
        <div class="music-credit">
          <a href="https://soundcloud.com/toast_limon-official-tm" target="_blank" rel="noopener">Zeni</a> ·
          <a href="https://soundcloud.com/toast_limon-official-tm/smash-court-2-usa-nyc-times" target="_blank" rel="noopener">Smash Court 2 - USA, NYC, Times Square</a>
        </div>
      </div>
      <button class="music-toggle" id="music-toggle" aria-label="Toggle music player">&#9834;</button>
    `;
    const toggle = document.getElementById('music-toggle');
    const panel = document.getElementById('music-panel');
    const close = document.getElementById('music-close');
    toggle.addEventListener('click', () => panel.classList.toggle('is-open'));
    close.addEventListener('click', () => panel.classList.remove('is-open'));
  }

  // Duplicates the home page's scene stack once, then snaps the scroll
  // position back by one copy's height whenever it crosses a seam —
  // the jump is invisible because the duplicate is pixel-identical.
  function initInfiniteScroll() {
    const wrapper = document.getElementById('loop-wrapper');
    if (!wrapper) return;

    const originalHeight = wrapper.offsetHeight;
    const clone = wrapper.cloneNode(true);
    clone.removeAttribute('id');
    clone.setAttribute('aria-hidden', 'true');
    wrapper.parentNode.insertBefore(clone, wrapper.nextSibling);

    const startOffset = wrapper.offsetTop;
    let ticking = false;

    function handleScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const relative = window.scrollY - startOffset;
        if (relative >= originalHeight) {
          window.scrollTo(0, window.scrollY - originalHeight);
        } else if (relative < 0) {
          window.scrollTo(0, window.scrollY + originalHeight);
        }
        ticking = false;
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  function renderPosts() {
    const mount = document.getElementById('posts-list');
    if (!mount || typeof POSTS === 'undefined') return;

    mount.innerHTML = POSTS.map((post) => `
      <article class="post-card pixel-panel" data-id="${post.id}">
        <header class="post-card-header">
          <h2 class="post-title">${post.title}</h2>
          <time class="post-date">${post.date}</time>
        </header>
        <p class="post-excerpt">${post.excerpt}</p>
        <div class="post-content" hidden>
          ${post.content.split('\n\n').map((p) => `<p>${p}</p>`).join('')}
        </div>
        <button class="pixel-btn post-toggle" type="button">Read more</button>
      </article>
    `).join('');

    mount.querySelectorAll('.post-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.post-card');
        const content = card.querySelector('.post-content');
        const isHidden = content.hasAttribute('hidden');
        if (isHidden) {
          content.removeAttribute('hidden');
          btn.textContent = 'Show less';
        } else {
          content.setAttribute('hidden', '');
          btn.textContent = 'Read more';
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectNav();
    injectMusicWidget();
    initInfiniteScroll();
    renderPosts();
  });
})();
