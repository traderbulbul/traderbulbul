async function loadResearch() {
  const container = document.querySelector('[data-research-list]');
  if (!container) return;
  try {
    const response = await fetch('/content/research.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Research content could not be loaded.');
    const data = await response.json();
    const posts = (data.posts || []).filter(post => post.status === 'Published')
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    if (!posts.length) {
      container.innerHTML = '<div class="notice">No research articles have been published yet. New research will appear here when published through the admin area.</div>';
      return;
    }
    container.replaceChildren();
    posts.forEach(post => {
      const article = document.createElement('article'); article.className = 'card article-card';
      const meta = document.createElement('div'); meta.className = 'card-number';
      meta.textContent = (post.category || 'RESEARCH') + (post.date ? ' / ' + new Date(post.date).toLocaleDateString() : '');
      article.appendChild(meta);
      if (post.image) {
        const image = document.createElement('img'); image.src = post.image; image.alt = post.title || 'Research image'; image.loading = 'lazy';
        image.style.cssText = 'width:100%;max-height:260px;object-fit:cover;margin-bottom:8px;border:1px solid #303030';
        article.appendChild(image);
      }
      const title = document.createElement('h3'); title.textContent = post.title || 'Untitled research'; article.appendChild(title);
      const summary = document.createElement('p'); summary.textContent = post.summary || ''; article.appendChild(summary);
      if (post.body) {
        const details = document.createElement('details');
        const summaryEl = document.createElement('summary'); summaryEl.textContent = 'READ RESEARCH DETAILS';
        const body = document.createElement('div'); body.textContent = post.body;
        body.style.cssText = 'white-space:pre-wrap;color:#aaa;margin-top:14px;font-size:.9rem';
        details.append(summaryEl, body); article.appendChild(details);
      }
      if (post.methodology) { const el = document.createElement('p'); el.textContent = 'Methodology: ' + post.methodology; article.appendChild(el); }
      if (post.limitations) { const el = document.createElement('p'); el.textContent = 'Limitations: ' + post.limitations; article.appendChild(el); }
      if (Array.isArray(post.tags) && post.tags.length) {
        const tags = document.createElement('div');
        post.tags.forEach(tag => { const span = document.createElement('span'); span.className = 'tag'; span.textContent = tag; tags.appendChild(span); });
        article.appendChild(tags);
      }
      container.appendChild(article);
    });
  } catch (error) {
    container.innerHTML = '<div class="notice">Research entries are temporarily unavailable. Please check back later.</div>';
    console.error(error);
  }
}
loadResearch();
