import { html } from '@polymer/polymer/polymer-element.js';
import { GridElement } from '@vaadin/vaadin-grid/src/vaadin-grid';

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
 * `epo-table`
 * epo-table
 *
 * @customElement
 * @demo demo/index.html
 */
class EpoTable extends EpoEventsMixin(EpoPropertiesMixin(GridElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-table';
  }
  static get version(){
    return '0.0.1';
  }

}

window.customElements.define(EpoTable.is, EpoTable);
export { EpoTable };
