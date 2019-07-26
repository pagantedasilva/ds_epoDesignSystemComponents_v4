import { html } from '@polymer/polymer/polymer-element.js';
import { EmailFieldElement } from '@vaadin/vaadin-text-field/src/vaadin-email-field';

/**
 * `<epo-email-field>` is a Web Component for email field control in forms.
 *
 * ```html
 * <epo-email-field label="Epo Name">
 * </epo-email-field>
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

class EpoEmailField extends EpoEventsMixin(EpoPropertiesMixin(EmailFieldElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }

    static get is() {
        return 'epo-email-field';
    }

    static get version(){
        return '0.0.1'
    }
}

window.customElements.define(EpoEmailField.is, EpoEmailField);
export { EpoEmailField };


