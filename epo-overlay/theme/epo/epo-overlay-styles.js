import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-overlay" theme-for="vaadin-overlay">
  <template>
    <style> </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
