(function (AX) {
  'use strict';
  AX.Panel = {
    create(node) {
      const el = document.createElement('section'); el.classList.add('ax-panel');
      el.setAttribute('aria-label', node.name); return el;
    },
    mount({title, children = []} = {}) {
      const section = document.createElement('section'); section.className = 'ax-ui-panel';
      if (title) { const h = document.createElement('h2'); h.textContent = title; section.append(h); }
      children.forEach(c => section.append(c)); return section;
    }
  };
})(window.AX = window.AX || {});
