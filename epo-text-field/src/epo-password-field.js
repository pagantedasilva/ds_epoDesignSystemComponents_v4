import { html } from '@polymer/polymer/polymer-element.js';
import { PasswordFieldElement } from '@vaadin/vaadin-text-field/src/vaadin-password-field';

/**
 * `<epo-password-field>` is a Web Component for password field control in forms.
 *
 * ```html
 * <epo-password-field label="Epo Name">
 * </epo-password-field>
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

class EpoPasswordField extends EpoEventsMixin(EpoPropertiesMixin(PasswordFieldElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }

    static get is() {
        return 'epo-password-field';
    }

    static get version(){
        return '0.0.1'
    }
}

window.customElements.define(EpoPasswordField.is, EpoPasswordField);
export { EpoPasswordField };


