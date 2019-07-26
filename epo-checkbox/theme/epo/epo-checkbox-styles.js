import '@epo/epo-styles/color.js';
import '@epo/epo-styles/style.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-checkbox" theme-for="vaadin-checkbox">
  <template>
    <style>
      :host([indeterminate]) [part="checkbox"]::after {
        background-color: var(--lumo-primary-color);
      }
      :host([indeterminate][disabled]) [part="checkbox"] {
        background-color: var(--lumo-contrast-30pct);
      }
      :host([indeterminate][disabled]) [part="checkbox"]::after {
        opacity: 0;
      }
    </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
