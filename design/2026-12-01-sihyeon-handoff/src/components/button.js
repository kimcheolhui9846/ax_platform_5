(function (AX) {
  'use strict';
  AX.Button = {
    create(node, context) {
      const el = document.createElement('button'); el.type = 'button';
      const disabled = context.isDisabled ? context.isDisabled(node) : context.engine.property(node, 'State') === 'Disabled';
      el.disabled = disabled; el.classList.add('ax-button'); if (context.engine.property(node, 'Kind') === 'Primary') el.classList.add('ax-button--primary');
      if (disabled) el.setAttribute('aria-disabled', 'true');
      const labelKey = Object.keys(node.component || {}).find(k => k.split('#')[0] === 'Label');
      if (labelKey) {
        const label = node.component[labelKey];
        const value = label.boundVariables && label.boundVariables.value ? context.store.get(label.boundVariables.value.id) : label.value;
        if (value) el.setAttribute('aria-label', value);
      }
      const selected = context.engine.property(node, 'Selected');
      if (selected !== undefined) {
        el.setAttribute('aria-pressed', String(selected === 'On'));
        el.classList.add(selected === 'On' ? 'is-selected' : 'is-unselected');
      }
      return el;
    },
    /* Framework-neutral component for a new view. The renderer uses source geometry. */
    mount({label, kind = 'primary', disabled = false, selected = false, onClick} = {}) {
      const el = document.createElement('button'); el.type = 'button';
      el.className = 'ax-ui-button ax-ui-button--' + kind;
      el.textContent = label || ''; el.disabled = disabled;
      if (selected) { el.classList.add('is-selected'); el.setAttribute('aria-pressed', 'true'); }
      if (onClick) el.addEventListener('click', onClick);
      return el;
    }
  };
})(window.AX = window.AX || {});
