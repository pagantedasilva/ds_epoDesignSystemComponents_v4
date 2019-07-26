import { html } from '@polymer/polymer/polymer-element.js';
import { SelectElement } from '@vaadin/vaadin-select/src/vaadin-select';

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
 * `epo-dropdown`
 * epo dropdown
 *
 * @customElement
 * @epo
 */
class EpoDropdown extends EpoEventsMixin(EpoPropertiesMixin(SelectElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-dropdown';
  }
  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoDropdown.is, EpoDropdown);
export { EpoDropdown };
