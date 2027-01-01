/**
 * Toggle the details panels on the home page project cards.
 */
export function initExpandableProjects() {
  const buttons = document.querySelectorAll('button.expand-btn');

  for (const button of buttons) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) continue;

    const label = [...button.childNodes].find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );

    const setHeight = () => {
      const inner = panel.querySelector('.project-expanded-inner');
      panel.style.maxHeight = `${inner.offsetHeight + 1}px`;
    };

    const observer = new ResizeObserver(() => {
      if (panel.classList.contains('open')) setHeight();
    });
    observer.observe(panel.querySelector('.project-expanded-inner'));

    button.addEventListener('click', () => {
      const open = !panel.classList.contains('open');
      panel.classList.toggle('open', open);
      button.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
      panel.inert = !open;

      if (open) {
        setHeight();
      } else {
        panel.style.maxHeight = '';
        for (const video of panel.querySelectorAll('video')) video.pause();
      }

      if (label) label.textContent = open ? ' Show Less' : ' View More';
    });
  }
}
