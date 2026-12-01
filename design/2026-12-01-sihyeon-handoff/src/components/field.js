(function (AX) {
  'use strict';
  AX.Field = {
    create(node, context, textStyle) {
      const spec = node.field;
      const input = document.createElement(spec.multiline ? 'textarea' : 'input');
      if (!spec.multiline) input.type = spec.type;
      input.className = 'ax-native-field'; input.name = spec.key;
      input.setAttribute('aria-label', spec.label || spec.key);
      input.placeholder = spec.placeholder || '';
      const current = context.store.get(spec.key);
      input.value = current === undefined ? spec.initial || '' : typeof current === 'string' ? current : String(current);
      if ((input.value === '미정' && spec.placeholder) || input.value === spec.placeholder || input.value === '입력란을 눌러 예시 답변을 작성해 주세요.') input.value = '';
      if (spec.key === 'password') input.autocomplete = 'new-password';
      else input.autocomplete = 'off';
      if (spec.multiline) input.rows = 2;
      Object.assign(input.style, textStyle);
      input.style.position = 'absolute'; input.style.inset = '0'; input.style.width = '100%'; input.style.height = '100%';
      const text = (node.children || []).find(c => c.id === spec.textId);
      if (text) { input.style.padding = `${text.y}px ${Math.max(0,node.width-text.x-text.width)}px ${Math.max(0,node.height-text.y-text.height)}px ${text.x}px`; }
      input.addEventListener('click', e => e.stopPropagation());
      input.addEventListener('keydown', e => e.stopPropagation());
      input.addEventListener('input', () => {
        context.store.set(spec.key, input.value);
        if (spec.key === 'directAnswer') context.store.set('directState', input.value.trim() ? 'Default' : 'Disabled');
        context.onInput && context.onInput(spec.key, input.value, node);
      });
      input.addEventListener('change', () => context.onCommit && context.onCommit(spec.key, input.value, node));
      return input;
    }
  };
})(window.AX = window.AX || {});
