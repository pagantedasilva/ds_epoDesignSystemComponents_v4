import { html } from '@polymer/polymer/polymer-element.js';
import { ProgressBarElement } from '@vaadin/vaadin-progress-bar/src/vaadin-progress-bar';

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
 * `epo-progress-bar`
 * epo progress bar
 *
 * @customElement
 * @polymer
 * @demo demo/index.html
 */
class EpoProgressBar extends EpoEventsMixin(EpoPropertiesMixin(ProgressBarElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-progress-bar';
  }

  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoProgressBar.is, EpoProgressBar);
export { EpoProgressBar };
