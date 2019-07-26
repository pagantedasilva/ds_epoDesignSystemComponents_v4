import { html } from '@polymer/polymer/polymer-element.js';
import { DatePickerElement } from '@vaadin/vaadin-date-picker/src/vaadin-date-picker.js';

/**
 * `<epo-date-picker>` is a Web Component for date-picker control in forms.
 *
 * ```html
 * <epo-date-picker label="Epo Name">
 * </epo-date-picker>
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

class EpoDatePicker extends EpoEventsMixin(EpoPropertiesMixin(DatePickerElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }

    static get is() {
        return 'epo-date-picker';
    }

    static get version() {
        return '0.0.1';
    }
}

window.customElements.define(EpoDatePicker.is, EpoDatePicker);
export { EpoDatePicker };


