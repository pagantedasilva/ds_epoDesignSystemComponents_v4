import { html } from '@polymer/polymer/polymer-element.js';
import { NumberFieldElement } from '@vaadin/vaadin-text-field/src/vaadin-number-field';

/**
 * `<epo-number-field>` is a Web Component for number field control in forms.
 *
 * ```html
 * <epo-number-field label="Epo Name">
 * </epo-number-field>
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

class EpoNumberField extends EpoEventsMixin(EpoPropertiesMixin(NumberFieldElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }

    static get is() {
        return 'epo-number-field';
    }

    static get version(){
        return '0.0.1'
    }
}

window.customElements.define(EpoNumberField.is, EpoNumberField);
export { EpoNumberField };


