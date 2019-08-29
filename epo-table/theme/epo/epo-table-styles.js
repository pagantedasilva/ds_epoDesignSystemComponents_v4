import '@epo/epo-styles/color.js';
import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';
import '@epo/epo-checkbox/theme/epo/epo-checkbox.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-table" theme-for="vaadin-grid">
  <template>
    <style> 
      :host {
        --epo-table-selected-row-color: #C2D9F4;
        --epo-table-hover-row-color:#EBF2FD;
      }
      
      :host(:not([reordering])) [part~="row"][selected] [part~="body-cell"]:not([part~="details-cell"]) {
        background-color:var(--epo-table-selected-row-color);
      }

      :host [part~="row"]:hover [part~="body-cell"] {
        background-color: var(--epo-table-hover-row-color);
      }
      
    </style>
  </template>
</dom-module><dom-module theme-for="epo-checkbox" id="vaadin-grid-select-all-checkbox-lumo">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
