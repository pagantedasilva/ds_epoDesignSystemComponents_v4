import { html } from '@polymer/polymer/polymer-element.js';
import { GridSortColumnElement } from '@vaadin/vaadin-grid/src/vaadin-grid-sort-column';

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
 * `epo-table-sort-column`
 * epo-table-sort-column
 *
 * @customElement
 * @demo demo/index.html
 */
class EpoTableSortColumn extends EpoEventsMixin(EpoPropertiesMixin(GridSortColumnElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-table-sort-column';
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

window.customElements.define(EpoTableSortColumn.is, EpoTableSortColumn);
export { EpoTableSortColumn };
