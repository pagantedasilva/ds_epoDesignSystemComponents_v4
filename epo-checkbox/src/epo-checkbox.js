import { html } from '@polymer/polymer/polymer-element.js';
import { CheckboxElement } from '@vaadin/vaadin-checkbox/src/vaadin-checkbox.js';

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
 * `epo-checkbox`
 * epo checkbox
 *
 * @customElement
 * @polymer
 * @demo demo/index.html
 */
class EpoCheckbox extends EpoEventsMixin(EpoPropertiesMixin(CheckboxElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-checkbox';
  }

  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoCheckbox.is, EpoCheckbox);
export { EpoCheckbox };
