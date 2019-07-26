import { html } from '@polymer/polymer/polymer-element.js';
import { GridFilterElement } from '@vaadin/vaadin-grid/src/vaadin-grid-filter';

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
 * `epo-table-filter`
 * epo-table-filter
 *
 * @customElement
 * @demo demo/index.html
 */
class EpoTableFilter extends EpoEventsMixin(EpoPropertiesMixin(GridFilterElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-table-filter';
  }
  static get version(){
    return '0.0.1';
  }

}

window.customElements.define(EpoTableFilter.is, EpoTableFilter);
export { EpoTableFilter };
