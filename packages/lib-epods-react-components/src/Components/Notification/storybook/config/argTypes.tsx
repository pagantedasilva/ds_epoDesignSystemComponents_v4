import React from "react";

export const argTypes = {
    header: {
        table: { category: 'Content' },
        defaultValue: 'Dialog title',
        control: { type: 'text' },
    },
    icon: { table: { category: 'Content' }, defaultValue: 'chat_bubble' },
    headerEllipsis: { table: { category: 'Content' } },
    hideHeader: { table: { category: 'Content' } },
    kind: { table: { category: 'Content' } },
    closeable: { table: { category: 'Content' } },
    size: { table: { category: 'Content' }, control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] }, defaultValue: "default" },
    layout: { table: { category: 'Content' }, control: { type: 'select', options: ['default', 'full', 'auto'] }, defaultValue: "default", options: ['default', 'full', 'auto'], },
    isOpen: { table: { disable: true } },
    mountNode: { table: { disable: true } },
    animate: { table: { disable: true } },
    autofocus: { table: { disable: true } },
    focusLock: { table: { disable: true } },
    onClose: { table: { disable: true } },
    role: { table: { disable: true } },
    unstable_ModalBackdropScroll: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },


    /* children: { table: { disable: true }, hide: true },
    ariaLabel: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } }, */
    story: { table: { disable: true }, hide: true },
    children: { table: { disable: true }, hide: true },
}