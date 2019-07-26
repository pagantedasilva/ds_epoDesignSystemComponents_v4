import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

import '@epo/epo-button/theme/epo/epo-button.js';
import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-date-picker-overlay-content" theme-for="vaadin-date-picker-overlay-content">
  <template>
    <style>  </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
