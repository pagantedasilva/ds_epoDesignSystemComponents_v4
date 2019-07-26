import { html } from '@polymer/polymer/polymer-element.js';
import { GridTreeToggleElement } from '@vaadin/vaadin-grid/src/vaadin-grid-tree-toggle';

export const EpoPropertiesMixin = SuperClass => class extends SuperClass {
  static get properties() {
    return {
    }
  }
}

export const EpoEventsMixin = SuperClass => class extends SuperClass {
  ready() {
    super.ready();
  }

}

/**
 * `epo-table-tree-toggle`
 * epo-table-tree-toggle
 *
 * @customElement
 * @demo demo/index.html
 */
class EpoTableTreeToggle extends EpoEventsMixin(EpoPropertiesMixin(GridTreeToggleElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-table-tree-toggle';
  }
  static get version(){
    return '0.0.1';
  }

}

window.customElements.define(EpoTableTreeToggle.is, EpoTableTreeToggle);
export { EpoTableTreeToggle };
