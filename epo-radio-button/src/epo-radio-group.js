import { html } from '@polymer/polymer/polymer-element.js';
import { RadioGroupElement } from '@vaadin/vaadin-radio-button/src/vaadin-radio-group';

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
 * `epo-radio-group`
 * epo radio group
 *
 * @customElement
 * @epo
 */
class EpoRadioGroup extends EpoEventsMixin(EpoPropertiesMixin(RadioGroupElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-radio-group';
  }
  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoRadioGroup.is, EpoRadioGroup);
export { EpoRadioGroup };
