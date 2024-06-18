import React from "react";

export const argTypes = {
    size: {
        description: 'Defines the size of the component based on a list of presets',
        table: { category: 'Theme and layout' },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large'],
        },
        defaultValue: 'default'
    },
    closeOnClick: {
        description: 'Closes overlay when clicking within',
        table: { category: 'Control' },
        control: {
            type: 'boolean',
        },
        defaultValue: true
    },
    onContextMenu: {
        description: 'Defines the interaction area',
        table: { category: 'Control' }
    },
    onShow: {
        description: 'Calls an onShow event',
        table: { category: 'Events' }
    },
    onHide: {
        description: 'Calls an onHide event',
        table: { category: 'Events' }
    },
    menuProps: {
        description: 'Object with properties to inject into the component',
        table: { category: 'Control' }
    },
    // -----------------------------------
    anchorPoint: { table: { disable: true } },
    visible: { table: { disable: true } },
    id: { table: { disable: true } },
    story: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
}