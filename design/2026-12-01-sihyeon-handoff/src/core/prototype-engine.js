(function (AX) {
  'use strict';
  class PrototypeEngine {
    constructor(design, store) {
      this.design = design; this.store = store;
      this.frames = new Map(design.frames.map(f => [f.id, f]));
      this.nodes = new Map(); this.owners = new Map();
      const walk = (n, owner) => { this.nodes.set(n.id, n); this.owners.set(n.id, owner); for (const c of n.children || []) walk(c, owner); };
      design.frames.forEach(f => walk(f, f.id));
      this.timers = []; this.onNavigate = () => {}; this.onStateChange = () => {};
      this.onExternal = url => window.open(url, '_blank', 'noopener,noreferrer');
    }
    evaluate(data) {
      if (data == null) return undefined;
      if (data.type === 'VARIABLE_ALIAS') return this.store.get(data.value.id);
      if (data.type !== 'EXPRESSION') return data.value;
      const args = data.value.expressionArguments.map(a => this.evaluate(a));
      switch (data.value.expressionFunction) {
        case 'EQUALS': return args[0] === args[1];
        case 'NOT_EQUAL': return args[0] !== args[1];
        case 'AND': return args.every(Boolean);
        case 'OR': return args.some(Boolean);
        case 'NOT': return !args[0];
        case 'NEGATE': return -args[0];
        case 'ADDITION': return args[0] + args[1];
        case 'SUBTRACTION': return args[0] - args[1];
        case 'MULTIPLICATION': return args[0] * args[1];
        case 'DIVISION': return args[0] / args[1];
        case 'LESS_THAN': return args[0] < args[1];
        case 'LESS_THAN_OR_EQUAL': return args[0] <= args[1];
        case 'GREATER_THAN': return args[0] > args[1];
        case 'GREATER_THAN_OR_EQUAL': return args[0] >= args[1];
        default: throw new Error('Unsupported expression: ' + data.value.expressionFunction);
      }
    }
    execute(actions) {
      let destination = null;
      const run = list => {
        for (const a of list || []) {
          if (a.type === 'SET_VARIABLE') this.store.set(a.variableId, this.evaluate(a.variableValue), {silent: true});
          else if (a.type === 'CONDITIONAL') {
            const block = a.conditionalBlocks.find(b => !b.condition || this.evaluate(b.condition));
            if (block) run(block.actions);
          } else if (a.type === 'NODE') {
            if (['NAVIGATE', 'OVERLAY', 'SWAP'].includes(a.navigation) && this.frames.has(a.destinationId)) destination = a.destinationId;
            else if (a.navigation === 'CHANGE_TO') this.store.set('componentVariant:' + a.destinationId, true, {silent: true});
          } else if (a.type === 'BACK' || a.type === 'CLOSE') history.back();
          else if (a.type === 'URL') this.onExternal(a.url);
          else if (a.type === 'SET_VARIABLE_MODE') this.store.set('mode:' + a.variableCollectionId, a.variableModeId, {silent: true});
        }
      };
      run(actions); this.store.save();
      if (destination) this.navigate(destination);
      else this.onStateChange();
      return destination;
    }
    click(id) {
      const node = this.nodes.get(id); if (!node) return null;
      let destination = null;
      for (const r of node.reactions || []) if (r.trigger.type === 'ON_CLICK') destination = this.execute(r.actions) || destination;
      return destination;
    }
    navigate(id, options = {}) {
      if (!this.frames.has(id)) throw new Error('Unknown screen: ' + id);
      this.clearTimers(); this.store.frame = id; this.store.save();
      this.onNavigate(this.frames.get(id), options);
      if (options.timers !== false) this.scheduleTimers(id);
    }
    scheduleTimers(id) {
      const frame = this.frames.get(id);
      const visit = n => {
        for (const r of n.reactions || []) if (r.trigger.type === 'AFTER_TIMEOUT') {
          this.timers.push(setTimeout(() => { if (this.store.frame === id) this.execute(r.actions); }, Math.max(10, r.trigger.timeout * 1000)));
        }
        for (const c of n.children || []) visit(c);
      };
      visit(frame);
    }
    clearTimers() { this.timers.forEach(clearTimeout); this.timers = []; }
    property(node, name) {
      const props = node.component || {};
      const key = Object.keys(props).find(k => k === name || k.split('#')[0] === name);
      if (!key) return undefined;
      const p = props[key];
      return p.boundVariables && p.boundVariables.value ? this.store.get(p.boundVariables.value.id) : p.value;
    }
  }
  AX.PrototypeEngine = PrototypeEngine;
})(window.AX = window.AX || {});
