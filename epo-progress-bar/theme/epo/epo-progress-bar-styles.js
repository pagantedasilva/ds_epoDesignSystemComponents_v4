import '@polymer/polymer/lib/elements/custom-style.js';
import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-progress-bar" theme-for="vaadin-progress-bar">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);

/* Safari fails to declare animations for pseudo elements inside a shadow DOM */
