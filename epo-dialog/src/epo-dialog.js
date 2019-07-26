import { html } from '@polymer/polymer/polymer-element.js';
import { DialogElement } from '@vaadin/vaadin-dialog/src/vaadin-dialog';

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
 * `epo-dialog`
 * epo dialog
 *
 * @customElement
 * @polymer
 * @demo demo/index.html
 */
class EpoDialog extends EpoEventsMixin(EpoPropertiesMixin(DialogElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-dialog';
  }
  static get version(){
    return '0.0.1';
  }


}

window.customElements.define(EpoDialog.is, EpoDialog);
export { EpoDialog };
