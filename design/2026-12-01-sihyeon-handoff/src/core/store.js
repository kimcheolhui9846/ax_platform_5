(function (AX) {
  'use strict';
  const KEY = 'sihyeon.handoff.v1';
  class Store {
    constructor(design, options = {}) {
      this.design = design;
      this.names = Object.fromEntries(Object.values(design.variables).map(v => [v.name, v.id]));
      this.defaults = Object.fromEntries(Object.values(design.variables).map(v => [v.id, structuredClone(v.value)]));
      this.values = {...this.defaults};
      this.fields = {};
      this.records = [];
      this.assets = [];
      this.frame = design.frames[0].id;
      this.listeners = new Set();
      if (options.persist !== false) {
        try {
          const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
          if (saved && saved.version === 1) {
            Object.assign(this.values, saved.values);
            this.fields = saved.fields || {};
            this.records = saved.records || [];
            this.assets = saved.assets || [];
            this.frame = saved.frame || this.frame;
          }
        } catch (_) { /* A browser may disable storage for a file:// document. */ }
      }
    }
    id(key) { return this.names[key] || key; }
    get(key) { const id = this.id(key); return Object.hasOwn(this.values, id) ? this.values[id] : this.fields[key]; }
    set(key, value, options = {}) {
      const id = this.id(key);
      if (Object.hasOwn(this.defaults, id)) this.values[id] = value;
      else this.fields[key] = value;
      if (!options.silent) this.save();
    }
    save() {
      try {
        const fields = Object.fromEntries(Object.entries(this.fields).filter(([k]) => !/password|email|signupName/i.test(k)));
        localStorage.setItem(KEY, JSON.stringify({version: 1, values: this.values, fields, records: this.records, assets: this.assets, frame: this.frame}));
      } catch (_) { /* Continue in memory if storage is full or not available. */ }
    }
    reset() {
      this.values = structuredClone(this.defaults); this.fields = {}; this.records = []; this.assets = []; this.frame = this.design.frames[0].id;
      try { localStorage.removeItem(KEY); } catch (_) {}
      this.emit();
    }
    subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
    emit() { for (const fn of this.listeners) fn(this); }
  }
  AX.Store = Store;
})(window.AX = window.AX || {});
