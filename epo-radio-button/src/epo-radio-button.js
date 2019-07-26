import { html } from '@polymer/polymer/polymer-element.js';
import { RadioButtonElement } from '@vaadin/vaadin-radio-button/src/vaadin-radio-button';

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
 * `epo-radio-button`
 * epo radio button
 *
 * @customElement
 * @epo
 */
class EpoRadioButton extends EpoEventsMixin(EpoPropertiesMixin(RadioButtonElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-radio-button';
  }
  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoRadioButton.is, EpoRadioButton);
export { EpoRadioButton };
