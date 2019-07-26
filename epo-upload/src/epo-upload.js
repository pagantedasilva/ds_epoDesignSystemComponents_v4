import { html } from '@polymer/polymer/polymer-element.js';
import { UploadElement } from '@vaadin/vaadin-upload/src/vaadin-upload.js';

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
 * `epo-upload`
 * epo upload
 *
 * @customElement
 * @polymer
 * @demo demo/index.html
 */
class EpoUpload extends EpoEventsMixin(EpoPropertiesMixin(UploadElement)) {

  constructor() {
    super();
  }

  ready() {
    super.ready();
  }

  static get is() {
    return 'epo-upload';
  }

  static get version() {
    return '0.0.1';
  }

}

window.customElements.define(EpoUpload.is, EpoUpload);
export { EpoUpload };
