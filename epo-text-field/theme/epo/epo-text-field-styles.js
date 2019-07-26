import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-text-field" theme-for="vaadin-text-field">
  <template>
    <style> 
      [part="input-field"]{
        box-shadow:inset 0 0 0 1px var(--lumo-contrast-30pct);
        background-color:var(--lumo-base-color);
      }
      :host([invalid]) [part="input-field"]{
        box-shadow:inset 0 0 0 1px var(--lumo-error-color);
      }
    </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
