// The two featured projects stay available even if the GitHub API is offline.
const list = document.querySelector('#list');
fetch('https://api.github.com/users/MarcosPoier/repos?sort=updated&per_page=100')
  .then(response => response.ok ? response.json() : [])
  .then(repos => {
    const featured = new Set(Array.from(list.querySelectorAll('a'), a => a.href));
    for (const repo of repos) {
      if (repo.fork || ['marcospoier', 'marcospoier.github.io'].includes(repo.name.toLowerCase())
          || featured.has(repo.html_url)) continue;
      const link = document.createElement('a');
      link.href = repo.html_url;
      link.className = 'project';
      const text = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = repo.name;
      text.append(title, repo.description || repo.language || '');
      link.append(text);
      list.append(link);
    }
  })
  .catch(() => { /* Keep the static links. */ });

const picture = document.querySelector('figure img');
const caption = document.querySelector('figcaption');
const front = {src: picture.src, alt: picture.alt, label: caption.textContent};
const back = {src: 'art/station.webp', alt: 'A paper plane on the blue bench at a seaside station.', label: 'Before the train arrives'};
const button = document.createElement('button');
button.type = 'button';
button.textContent = '↻';
button.setAttribute('aria-label', 'Turn the postcard over');
button.setAttribute('aria-pressed', 'false');
caption.setAttribute('aria-live','polite');
button.onclick = () => {
  const flip = button.getAttribute('aria-pressed') === 'false';
  const side = flip ? back : front;
  picture.src = side.src;
  picture.alt = side.alt;
  caption.firstChild.textContent = side.label;
  button.setAttribute('aria-pressed', String(flip));
};
caption.append(button);
