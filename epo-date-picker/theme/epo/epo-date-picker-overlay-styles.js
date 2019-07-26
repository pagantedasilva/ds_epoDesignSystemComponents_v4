import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-date-picker-overlay" theme-for="vaadin-date-picker-overlay">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
