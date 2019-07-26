import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-tab" theme-for="vaadin-tab">
  <template>
    <style>
      :host {
        font-weight: 600;
      }
    </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
