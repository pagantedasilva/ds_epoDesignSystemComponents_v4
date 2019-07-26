import { html } from '@polymer/polymer/polymer-element.js';
import { GridColumnElement } from '@vaadin/vaadin-grid/src/vaadin-grid-column';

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
 * `epo-table-column`
 * epo-table-column
 *
 * @customElement
 * @demo demo/index.html
 */
class EpoTableColumn extends EpoEventsMixin(EpoPropertiesMixin(GridColumnElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-table-column';
  }
  static get version() {
    return '0.0.1';
  }

  //Overwrite _findHostGrid() method changed the pattern because the localName is epo-table-column
  _findHostGrid() {
    let el = this;
    // Custom elements extending grid must have a specific localName
    while (el && !/^epo.*table(-pro)?$/.test(el.localName)) {
      el = el.assignedSlot ? el.assignedSlot.parentNode : el.parentNode;
    }
    return el || undefined;
  }

}

window.customElements.define(EpoTableColumn.is, EpoTableColumn);
export { EpoTableColumn };
