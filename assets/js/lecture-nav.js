(() => {
  const nav = document.querySelector('.lecture-nav');
  const article = document.querySelector('.post-content');
  const list = nav.querySelector('.lecture-nav-list');
  const toggle = nav.querySelector('.lecture-nav-toggle');
  const lectures = [];
  const stops = [];

  for (const heading of article.querySelectorAll(':scope > h2[id], :scope > h3[id]')) {
    const title = heading.textContent.trim();
    const lecture = title.match(/^Lecture (\d+): (.+)$/);
    const part = title.match(/^(Part \d+): /);
    if (heading.tagName === 'H2' && lecture) {
      const [, number, name] = lecture;
      const row = list.appendChild(document.createElement('li'));
      const details = row.appendChild(document.createElement('details'));
      const summary = details.appendChild(document.createElement('summary'));
      const marker = summary.appendChild(document.createElement('span'));
      marker.className = 'lecture-marker';
      marker.textContent = number;
      marker.setAttribute('aria-hidden', 'true');
      summary.append(document.createTextNode(name));
      summary.setAttribute('aria-label', title);

      const parts = details.appendChild(document.createElement('ol'));
      const group = { row, details, summary, parts, label: `Lecture ${number}` };
      lectures.push(group);
      stops.push({ heading, group });
    } else if (heading.tagName === 'H3' && part && lectures.length) {
      const group = lectures.at(-1);
      const row = group.parts.appendChild(document.createElement('li'));
      const link = row.appendChild(document.createElement('a'));
      link.href = `#${heading.id}`;
      link.textContent = title;
      stops.push({ heading, group, link, part: part[1] });
    } else {
      continue;
    }
    heading.tabIndex = -1;
  }

  if (!lectures.length) return;
  nav.parentElement.classList.add('lecture-layout');
  nav.hidden = false;
  article.querySelector('.lecture-index')?.setAttribute('hidden', '');
  lectures[0].details.open = true;

  function reveal(stop) {
    if (!stop || !list.clientHeight) return;
    const panel = list.getBoundingClientRect();
    const lecture = stop.group.summary.getBoundingClientRect();
    const part = stop.group.details.open && stop.link ? stop.link.getBoundingClientRect() : lecture;
    const top = part.bottom - lecture.top <= list.clientHeight ? lecture.top : part.top;
    if (top < panel.top) list.scrollTop += top - panel.top;
    else if (part.bottom > panel.bottom) list.scrollTop += part.bottom - panel.bottom;
  }

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    if (open) reveal(current);
  }

  let current;
  let scheduled = false;

  function update() {
    scheduled = false;
    // Use the last heading above a reading line, even deep inside a long part.
    const line = Math.max(80, Math.min(window.innerHeight * 0.28, 112));
    let lo = 0;
    let hi = stops.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (stops[mid].heading.getBoundingClientRect().top <= line) lo = mid + 1;
      else hi = mid;
    }

    const next = stops[lo - 1];
    if (current === next) return;
    current?.link?.removeAttribute('aria-current');
    if (current?.group !== next?.group) {
      const index = lectures.indexOf(next?.group);
      lectures.forEach((group, i) => {
        group.row.classList.toggle('is-past', i < index);
        group.details.open = i === Math.max(0, index);
        if (group === next?.group) group.summary.setAttribute('aria-current', 'location');
        else group.summary.removeAttribute('aria-current');
      });
    }

    current = next;
    toggle.textContent = next
      ? [next.group.label, next.part].filter(Boolean).join(' · ')
      : 'Lectures';
    if (next) {
      next.group.details.open = true;
      next.link?.setAttribute('aria-current', 'location');
      reveal(next);
    } else {
      list.scrollTop = 0;
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) || event.target.closest('.lecture-nav-list a, .lecture-nav-dismiss')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    toggle.focus();
  });

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  update();
})();
