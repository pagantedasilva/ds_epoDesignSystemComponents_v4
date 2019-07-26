import '@epo/epo-styles/sizing.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-password-field" theme-for="vaadin-password-field">
  <template>
    <style> </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
