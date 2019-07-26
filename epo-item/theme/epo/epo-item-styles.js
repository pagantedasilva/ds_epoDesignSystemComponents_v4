import '@epo/epo-styles/sizing.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';
import '@epo/epo-styles/typography.js';

const $_documentContainer = document.createElement('template');

$_documentContainer.innerHTML = `<dom-module id="epo-item" theme-for="vaadin-item">
  <template>
    <style></style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
