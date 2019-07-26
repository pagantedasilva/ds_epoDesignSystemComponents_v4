import { html } from '@polymer/polymer/polymer-element.js';
import { ItemElement } from '@vaadin/vaadin-item/src/vaadin-item';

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
 * `epo-item`
 * epo item
 *
 * @customElement
 * @epo
 */
class EpoItem extends EpoEventsMixin(EpoPropertiesMixin(ItemElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-item';
  }

}

window.customElements.define('epo-item', EpoItem);
export { EpoItem };
