import { html } from '@polymer/polymer/polymer-element.js';
import { TabsElement } from '@vaadin/vaadin-tabs/src/vaadin-tabs';

import './epo-tab.js';
/**
 * `<epo-tabs>` is a Web Component for tabs control in forms.
 *
 * ```html
 * <epo-tabs>
 * </epo-tabs>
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

class EpoTabs extends EpoEventsMixin(EpoPropertiesMixin(TabsElement)) {

    constructor() {
        super();
    }

    ready() {
        super.ready();
    }

    static get is() {
        return 'epo-tabs';
    }

    static get version() {
        return '0.0.1';
    }
}

window.customElements.define(EpoTabs.is, EpoTabs);
export { EpoTabs };


