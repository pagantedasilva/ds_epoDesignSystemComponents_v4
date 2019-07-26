import { html } from '@polymer/polymer/polymer-element.js';
import { ContextMenuElement } from '@vaadin/vaadin-context-menu/src/vaadin-context-menu.js';
import '@polymer/iron-icon/iron-icon.js';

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
 * `epo-context-menu`
 * epo context-menu
 *
 * @customElement
 * @demo demo/index.html
 */
class EpoContextMenu extends EpoEventsMixin(EpoPropertiesMixin(ContextMenuElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-context-menu';
  }
  static get version(){
    return '0.0.1';
  }

  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoContextMenu.is, EpoContextMenu);
export { EpoContextMenu };
