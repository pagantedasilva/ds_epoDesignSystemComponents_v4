import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-context-menu-overlay" theme-for="vaadin-context-menu-overlay">
  <template>
    <style></style>
  </template>
</dom-module><dom-module id="epo-context-menu-list-box" theme-for="vaadin-context-menu-list-box">
  <template>
    <style> </style>
  </template>
</dom-module><dom-module id="epo-context-menu-item" theme-for="vaadin-context-menu-item">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
