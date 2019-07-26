import '@epo/epo-styles/color.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-table-sorter" theme-for="vaadin-grid-sorter">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
