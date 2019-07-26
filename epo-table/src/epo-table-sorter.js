import { html } from '@polymer/polymer/polymer-element.js';
import { GridSorterElement } from '@vaadin/vaadin-grid/src/vaadin-grid-sorter';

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
 * `epo-table-sorter`
 * epo-table-sorter
 *
 * @customElement
 * @demo demo/index.html
 */
class EpoTableSorter extends EpoEventsMixin(EpoPropertiesMixin(GridSorterElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-table-sorter';
  }
  static get version(){
    return '0.0.1';
  }

}

window.customElements.define(EpoTableSorter.is, EpoTableSorter);
export { EpoTableSorter };
