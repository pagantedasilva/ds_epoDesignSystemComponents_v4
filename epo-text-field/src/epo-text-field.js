import { html } from '@polymer/polymer/polymer-element.js';
import { TextFieldElement } from '@vaadin/vaadin-text-field/src/vaadin-text-field';

/**
 * `<epo-text-field>` is a Web Component for text field control in forms.
 *
 * ```html
 * <epo-text-field label="Epo Name">
 * </epo-text-field>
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

class EpoTextField extends EpoEventsMixin(EpoPropertiesMixin(TextFieldElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }

    static get is() {
        return 'epo-text-field';
    }

    static get version(){
        return '0.0.1'
    }
}

window.customElements.define(EpoTextField.is, EpoTextField);
export { EpoTextField };


