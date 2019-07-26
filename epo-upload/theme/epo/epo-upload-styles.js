import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

import '@epo/epo-button/theme/epo/epo-button.js';
import '@epo/epo-progress-bar/theme/epo/epo-progress-bar.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`
  <dom-module id="epo-upload" theme-for="vaadin-upload">
    <template>
      <style></style>
    </template>
  </dom-module>
  <dom-module id="epo-upload-file" theme-for="vaadin-upload-file">
    <template>
      <style></style>
    </template>
  </dom-module>`;

document.head.appendChild($_documentContainer.content);