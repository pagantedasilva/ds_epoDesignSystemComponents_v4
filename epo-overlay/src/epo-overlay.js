import { html } from '@polymer/polymer/polymer-element.js';
import { OverlayElement } from '@vaadin/vaadin-overlay/src/vaadin-overlay';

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
 * `epo-overlay`
 * epo overlay
 *
 * @customElement
 * @epo
 */
class EpoOverlay extends EpoEventsMixin(EpoPropertiesMixin(OverlayElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-overlay';
  }
  static get version(){
    return '0.0.1';
  }

}

window.customElements.define(EpoOverlay.is, EpoOverlay);
export { EpoOverlay };
