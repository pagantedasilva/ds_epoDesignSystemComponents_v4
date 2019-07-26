import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-placeholder-styles">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
