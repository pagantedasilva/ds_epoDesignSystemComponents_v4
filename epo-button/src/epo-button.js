import { html } from '@polymer/polymer/polymer-element.js';
import { ButtonElement } from '@vaadin/vaadin-button/src/vaadin-button.js';

export const EpoPropertiesMixin = SuperClass => class extends SuperClass {
  static get properties() {
    return {}
  }
}

export const EpoEventsMixin = SuperClass => class extends SuperClass {
  ready() {
    super.ready();
  }
}

/**
 * `epo-button`
 * epo button
 *
 * @customElement
 * @polymer
 * @demo demo/index.html
 */
class EpoButton extends EpoEventsMixin(EpoPropertiesMixin(ButtonElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-button';
  }
  static get version(){
    return '0.0.1';
  }


}

window.customElements.define(EpoButton.is, EpoButton);
export { EpoButton };
