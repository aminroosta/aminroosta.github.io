(() => {
  const viewer = document.querySelector('.expandable-image-viewer');
  if (!viewer?.showModal) return;

  const closeButton = viewer.querySelector('button');
  const image = new Image();
  viewer.append(image);

  let activeTrigger;
  let transition;

  function changeView(trigger, update) {
    transition?.skipTransition();
    document.querySelector('.expandable-image-transition')?.classList.remove('expandable-image-transition');
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update();
      return;
    }

    trigger.classList.add('expandable-image-transition');
    const animation = document.startViewTransition(update);
    transition = animation;
    animation.finished.then(() => {
      if (transition !== animation) return;
      trigger.classList.remove('expandable-image-transition');
      transition = null;
    });
  }

  function open(trigger, thumbnail) {
    if (activeTrigger) return;
    activeTrigger = trigger;
    image.src = thumbnail.currentSrc || thumbnail.src;
    image.alt = thumbnail.alt;

    changeView(trigger, () => {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.setProperty('--expandable-scrollbar-width', `${scrollbarWidth}px`);
      viewer.showModal();
      trigger.classList.add('expandable-image-open');
    });
  }

  function close() {
    if (!activeTrigger || !viewer.open) return;
    const trigger = activeTrigger;
    activeTrigger = null;
    changeView(trigger, () => {
      trigger.classList.remove('expandable-image-open');
      viewer.close();
      document.body.style.removeProperty('--expandable-scrollbar-width');
      trigger.focus({ preventScroll: true });
    });
  }

  closeButton.addEventListener('click', close);
  viewer.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) close();
  });

  for (const thumbnail of document.querySelectorAll('img.expandable')) {
    if (thumbnail.closest('a, button')) continue;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'expandable-image-trigger';
    trigger.title = 'Expand image';
    trigger.setAttribute('aria-label', thumbnail.alt ? `Expand image: ${thumbnail.alt}` : 'Expand image');
    trigger.setAttribute('aria-haspopup', 'dialog');

    // Keep a responsive picture's sources together when adding the button.
    const content = thumbnail.closest('picture') || thumbnail;
    content.before(trigger);
    trigger.append(content);
    trigger.addEventListener('click', () => open(trigger, thumbnail));
  }
})();
