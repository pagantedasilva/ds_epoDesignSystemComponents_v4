import { html } from '@polymer/polymer/polymer-element.js';
import { ListBoxElement } from '@vaadin/vaadin-list-box/src/vaadin-list-box';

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
 * `epo-list-box`
 * epo list box
 *
 * @customElement
 * @epo
 */
class EpoListBox extends EpoEventsMixin(EpoPropertiesMixin(ListBoxElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-list-box';
  }
  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoListBox.is, EpoListBox);
export { EpoListBox };
