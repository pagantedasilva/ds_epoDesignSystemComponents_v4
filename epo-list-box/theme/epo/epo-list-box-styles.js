import '@epo/epo-styles/color.js';
import '@epo/epo-styles/spacing.js';
import '@epo/epo-styles/style.js';

import { html } from '@polymer/polymer/lib/utils/html-tag.js';

const $_documentContainer = html`<dom-module id="epo-list-box" theme-for="epo-list-box">
  <template>
    <style>
      /* Normal item */
      [part="items"] ::slotted(epo-item) {
        -webkit-tap-highlight-color: var(--lumo-primary-color-10pct);
        cursor: default;
      }

      [part="items"] ::slotted(epo-item) {
        outline: none;
        border-radius: var(--lumo-border-radius);
        padding-left: var(--_lumo-list-box-item-padding-left, calc(var(--lumo-border-radius) / 4));
        padding-right: calc(var(--lumo-space-l) + var(--lumo-border-radius) / 4);
      }

      /* Workaround to display checkmark in IE11 when list-box is not used in dropdown-menu */
      [part="items"] ::slotted(epo-item)::before {
        display: var(--_lumo-item-selected-icon-display);
      }
      /* Hovered item */
      /* TODO a workaround until we have "focus-follows-mouse". After that, use the hover style for focus-ring as well */

      [part="items"] ::slotted(epo-item:hover:not([disabled])) {
        background-color: var(--lumo-primary-color-10pct);
      }
      /* Focused item */

      @media (pointer: coarse) {
        [part="items"] ::slotted(epo-item:hover:not([disabled])) {
          background-color: transparent;
        }

        [part="items"] ::slotted([focus-ring]:not([disabled])) {
          box-shadow: none;
        }
      }
    </style>
  </template>
</dom-module>`;

document.head.appendChild($_documentContainer.content);
