(function (AX) {
  'use strict';
  AX.Navigation = {
    create(node) {
      const el = document.createElement('nav'); el.setAttribute('aria-label', '작업 메뉴');
      el.classList.add('ax-navigation'); return el;
    },
    mount(items, onSelect) {
      const nav = document.createElement('nav'); nav.className = 'ax-ui-navigation';
      nav.setAttribute('aria-label', '작업 메뉴');
      items.forEach(item => {
        const button = AX.Button.mount({label: item.label, kind: 'secondary', selected: item.active, onClick: () => onSelect(item.id)});
        if (item.active) button.setAttribute('aria-current', 'page'); nav.append(button);
      });
      return nav;
    }
  };
})(window.AX = window.AX || {});
