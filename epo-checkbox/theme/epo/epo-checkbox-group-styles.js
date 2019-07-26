import '@epo/epo-styles/color.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-checkbox-group" theme-for="vaadin-checkbox-group">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
