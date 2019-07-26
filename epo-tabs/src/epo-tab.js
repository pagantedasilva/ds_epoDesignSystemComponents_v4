import { html } from '@polymer/polymer/polymer-element.js';
import { TabElement } from '@vaadin/vaadin-tabs/src/vaadin-tab';

/**
 * `<epo-tab>` is a Web Component for tabs control in forms.
 *
 * ```html
 * <epo-tab>
 * </epo-tab>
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

class EpoTab extends EpoEventsMixin(EpoPropertiesMixin(TabElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }
      
    static get is() {
        return 'epo-tab';
    }

    static get version() {
        return '0.0.1';
    }
}

window.customElements.define(EpoTab.is, EpoTab);
export { EpoTab };


