import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-button" theme-for="vaadin-button">
  <template>
    <style>
      
      :host {
        font-weight: 600;
        cursor:pointer;
      }
      /* Underline hover and active tertiary buttons */
      :host([theme*="tertiary"][active]) {
        text-decoration:underline;
      }
      @media (hover: hover) {
        :host([theme*="tertiary"]:hover) {
          text-decoration:underline;
        }
      }
    </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
