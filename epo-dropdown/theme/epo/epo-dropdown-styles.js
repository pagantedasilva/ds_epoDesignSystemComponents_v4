import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';

import '@epo/epo-text-field/theme/epo/epo-text-field.js';
import '@epo/epo-item/theme/epo/epo-item.js';
import '@epo/epo-list-box/theme/epo/epo-list-box.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-dropdown" theme-for="vaadin-select">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
