import { html } from '@polymer/polymer/polymer-element.js';
import { TextAreaElement } from '@vaadin/vaadin-text-field/src/vaadin-text-area';

/**
 * `<epo-text-area>` is a Web Component for text area field control in forms.
 *
 * ```html
 * <epo-text-area label="Epo Name">
 * </epo-text-area>
 * ```
 * The following state attributes are available for styling:
 *
 * Attribute    | Description | Part name
 * -------------|-------------|------------
 *
 */
export const EpoPropertiesMixin = SuperClass => class extends SuperClass {
    //declare new properties
    static get properties() {
        return {
        };
    }
}

export const EpoEventsMixin = SuperClass => class extends SuperClass {
    ready() {
        super.ready();
    }

}

class EpoTextArea extends EpoEventsMixin(EpoPropertiesMixin(TextAreaElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }

    static get is() {
        return 'epo-text-area';
    }

    static get version(){
        return '0.0.1'
    }
}

window.customElements.define(EpoTextArea.is, EpoTextArea);
export { EpoTextArea };


