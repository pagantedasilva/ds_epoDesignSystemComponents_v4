import { html } from '@polymer/polymer/polymer-element.js';
import './epo-checkbox.js'
import { CheckboxGroupElement } from '@vaadin/vaadin-checkbox/src/vaadin-checkbox-group.js';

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
 * `epo-checkbox-group`
 * epo checkbox
 *
 * @customElement
 * @polymer
 * @demo demo/index.html
 */
class EpoCheckboxGroup extends EpoEventsMixin(EpoPropertiesMixin(CheckboxGroupElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-checkbox-group';
  }

  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoCheckboxGroup.is, EpoCheckboxGroup);
export { EpoCheckboxGroup };
