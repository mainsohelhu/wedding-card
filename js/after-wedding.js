/**
 * Dedicated After-Wedding A4 Flipable Album Controller
 * Handles theme sync, admin access gating, 3D A4 notebook page flipping,
 * photo/video rendering, zoom lightbox, and per-page guest comments.
 */
(function (window, document) {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = window.RoyalAlbumStore;
  if (!store) return;

  document.addEventListener('DOMContentLoaded', () => {
    const applyTheme = (editionId) => {
      const id = editionId === 'muslim' || editionId === 'christian' ? editionId : 'hindu';
      localStorage.setItem('royal_wedding_edition_v1', id);
      document.body.classList.toggle('edition-muslim', id === 'muslim');
      document.body.classList.toggle('edition-christian', id === 'christian');
      const brand = document.getElementById('afterPageBrand');
      if (brand) {
        if (id === 'muslim') {
          brand.textContent = 'Zayd & Aisha • After-Wedding A4 Album';
        } else if (id === 'christian') {
          brand.textContent = 'Julian & Elena • After-Wedding A4 Album';
        } else {
          brand.textContent = 'Shaurya & Meera • After-Wedding A4 Album';
        }
      }
      document.querySelectorAll('.nav-ed-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.edition === id);
      });
    };

    document.querySelectorAll('.nav-ed-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.edition));
    });
    applyTheme(localStorage.getItem('royal_wedding_edition_v1') || 'hindu');

    const gateCard = document.getElementById('afterAlbumGate');
    const unlockForm = document.getElementById('afterAlbumUnlockForm');
    const codeInput = document.getElementById('afterAlbumCodeInput');
    const errorEl = document.getElementById('afterAlbumError');
    const bookWrap = document.getElementById('afterAlbumBookWrap');
    const lockBtn = document.getElementById('lockAfterAlbumBtn');

    const statusEl = document.getElementById('afterBookStatus');
    const tagEl = document.getElementById('fbTag');
    const titleEl = document.getElementById('fbTitle');
    const captionEl = document.getElementById('fbCaption');
    const dateEl = document.getElementById('fbDate');
    const mediaWrap = document.getElementById('fbMediaWrap');
    const prevBtn = document.getElementById('fbPrevBtn');
    const nextBtn = document.getElementById('fbNextBtn');
    const leafEl = document.getElementById('flipbookLeaf');
    const bookEl = document.getElementById('flipbookBook');
    const pillsWrap = document.getElementById('fbPagePills');

    const commentsList = document.getElementById('fbCommentsList');
    const commentForm = document.getElementById('fbCommentForm');
    const commentAuthorInput = document.getElementById('fbCommentAuthor');
    const commentTextInput = document.getElementById('fbCommentText');

    const lb = document.getElementById('a4Lightbox');
    const lbImg = document.getElementById('a4LbImg');
    const lbCap = document.getElementById('a4LbCap');
    const lbClose = document.getElementById('a4LbClose');

    let currentIdx = 0;
    let isFlipping = false;

    const renderComments = (itemId) => {
      if (!commentsList) return;
      const list = store.getPageComments(itemId);
      commentsList.innerHTML = '';

      if (!list.length) {
        const empty = document.createElement('p');
        empty.style.fontSize = '0.84rem';
        empty.style.color = 'var(--ink-muted)';
        empty.textContent = 'No comments on this page yet. Be the first to share a memory!';
        commentsList.appendChild(empty);
        return;
      }

      list.forEach((c) => {
        const card = document.createElement('div');
        card.className = 'a4-comment-item';
        const author = document.createElement('strong');
        author.textContent = c.author;
        const date = document.createElement('small');
        date.textContent = c.date;
        const text = document.createElement('p');
        text.textContent = c.text;
        card.append(author, date, text);
        commentsList.appendChild(card);
      });
    };

    const renderPills = (items) => {
      if (!pillsWrap) return;
      pillsWrap.innerHTML = '';
      items.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `a4-pill-btn${idx === currentIdx ? ' active' : ''}`;
        btn.textContent = `Page ${String(idx + 1).padStart(2, '0')}`;
        btn.addEventListener('click', () => {
          if (idx !== currentIdx) flipToPage(idx, idx > currentIdx ? 1 : -1);
        });
        pillsWrap.appendChild(btn);
      });
    };

    const renderSpread = (idx) => {
      const items = store.getItems();
      if (!items.length) {
        statusEl.textContent = 'No Pages Yet';
        tagEl.textContent = 'Empty Notebook';
        titleEl.textContent = 'Memories Coming Soon';
        captionEl.textContent = 'The wedding admin has not added photos or videos yet.';
        dateEl.textContent = '';
        mediaWrap.innerHTML = '';
        if (commentsList) commentsList.innerHTML = '';
        return;
      }

      currentIdx = (idx + items.length) % items.length;
      const item = items[currentIdx];

      statusEl.textContent = `Page ${String(currentIdx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      tagEl.textContent = item.tag || (item.type === 'video' ? 'Ceremony Film' : 'After Wedding');
      titleEl.textContent = item.title;
      captionEl.textContent = item.caption;
      dateEl.textContent = item.createdAt ? `Added ${item.createdAt}` : '';

      mediaWrap.innerHTML = '';
      if (item.type === 'video') {
        const parsed = store.parseVideoMedia(item.src);
        if (parsed.kind === 'iframe') {
          const iframe = document.createElement('iframe');
          iframe.src = parsed.src;
          iframe.title = item.title;
          iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
          iframe.allowFullscreen = true;
          mediaWrap.appendChild(iframe);
        } else {
          const video = document.createElement('video');
          video.src = parsed.src;
          video.controls = true;
          video.playsInline = true;
          mediaWrap.appendChild(video);
        }
      } else {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.title;
        img.addEventListener('click', () => {
          if (!lb || !lbImg) return;
          lbImg.src = item.src;
          lbImg.alt = item.title;
          lbCap.textContent = item.title;
          lb.hidden = false;
        });
        mediaWrap.appendChild(img);
      }

      renderComments(item.id);
      renderPills(items);
    };

    const flipToPage = (targetIdx, direction = 1) => {
      const items = store.getItems();
      if (items.length <= 1 || isFlipping) return;

      if (prefersReducedMotion || typeof window.gsap === 'undefined') {
        renderSpread(targetIdx);
        return;
      }

      // Dedicated Mobile Card-Slide Transition
      if (!leafEl || window.innerWidth <= 960) {
        isFlipping = true;
        window.gsap.to(bookEl, {
          x: -direction * 24,
          opacity: 0.25,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            renderSpread(targetIdx);
            window.gsap.fromTo(
              bookEl,
              { x: direction * 24, opacity: 0.25 },
              {
                x: 0,
                opacity: 1,
                duration: 0.34,
                ease: 'power3.out',
                onComplete: () => { isFlipping = false; }
              }
            );
          }
        });
        return;
      }

      isFlipping = true;
      const startAngle = direction > 0 ? 0 : -180;
      const endAngle = direction > 0 ? -180 : 0;

      window.gsap.set(leafEl, { opacity: 1, rotateY: startAngle });
      window.gsap.to(leafEl, {
        rotateY: endAngle,
        duration: 0.72,
        ease: 'power2.inOut',
        onUpdate: function () {
          if (this.progress() >= 0.5 && !leafEl.dataset.swapped) {
            leafEl.dataset.swapped = '1';
            renderSpread(targetIdx);
          }
        },
        onComplete: () => {
          delete leafEl.dataset.swapped;
          window.gsap.set(leafEl, { opacity: 0, rotateY: 0 });
          isFlipping = false;
        }
      });
    };

    const syncLockState = () => {
      const unlocked = store.isGuestUnlocked();
      gateCard.hidden = unlocked;
      bookWrap.hidden = !unlocked;
      if (unlocked) renderSpread(currentIdx);
    };

    if (unlockForm) {
      unlockForm.addEventListener('submit', (e) => {
        e.preventDefault();
        errorEl.textContent = '';
        if (!store.verifyGuestAccessCode(codeInput.value)) {
          errorEl.textContent = 'Invalid or inactive access code. Please request a valid pass from the wedding admin.';
          return;
        }
        codeInput.value = '';
        syncLockState();
      });
    }

    if (lockBtn) {
      lockBtn.addEventListener('click', () => {
        store.lockGuestSession();
        syncLockState();
      });
    }

    if (commentForm) {
      commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const items = store.getItems();
        const currentItem = items[currentIdx];
        if (!currentItem) return;

        const author = commentAuthorInput.value.trim();
        const text = commentTextInput.value.trim();
        if (author.length < 2 || text.length < 2) return;

        store.addPageComment(currentItem.id, author, text);
        commentForm.reset();
        renderComments(currentItem.id);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => flipToPage(currentIdx - 1, -1));
    if (nextBtn) nextBtn.addEventListener('click', () => flipToPage(currentIdx + 1, 1));

    if (bookEl) {
      let swipeX = 0;
      bookEl.addEventListener('touchstart', (e) => {
        swipeX = e.changedTouches[0].screenX;
      }, { passive: true });
      bookEl.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - swipeX;
        if (Math.abs(diff) > 45) {
          flipToPage(currentIdx + (diff < 0 ? 1 : -1), diff < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
      if (lb && !lb.hidden) {
        if (e.key === 'Escape') lb.hidden = true;
        return;
      }
      if (!bookWrap.hidden) {
        if (e.key === 'ArrowLeft') flipToPage(currentIdx - 1, -1);
        if (e.key === 'ArrowRight') flipToPage(currentIdx + 1, 1);
      }
    });

    if (lbClose) lbClose.addEventListener('click', () => { lb.hidden = true; });
    if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) lb.hidden = true; });

    window.addEventListener('storage', () => {
      applyTheme(localStorage.getItem('royal_wedding_edition_v1') || 'hindu');
      syncLockState();
    });

    syncLockState();
  });
})(window, document);
