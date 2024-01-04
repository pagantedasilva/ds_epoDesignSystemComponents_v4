import React from "react";

export const argTypes = {
    isOpen: {
        description: 'Controls whether the SideCanvas is open or closed',
        table: {
            category: 'Control',
            type: {
                summary: "boolean",
            },
        },
        control: { type: 'boolean' },
    },
    onClose: {
        description: 'Function called when the SideCanvas is requested to close',
        table: {
            category: 'Events',
            type: {
                summary: "() => void",
            },
        }
    },
    backdrop: {
        description: 'Whether to display a backdrop behind the SideCanvas',
        table: {
            category: 'Appearance',
            type: {
                summary: "boolean",
            },
        },
        control: { type: 'boolean' },
    },
    shadow: {
        description: 'Enables or disables shadow around the SideCanvas',
        table: {
            category: 'Appearance',
            type: {
                summary: "boolean",
            },
        },
        control: { type: 'boolean' },
    },
    closeOnClickOutside: {
        description: 'If true, SideCanvas will close when clicking outside of it',
        table: { category: 'Behavior' },
        control: { type: 'boolean' },
    },
    asOverlay: {
        description: 'Determines if the SideCanvas should behave as an overlay',
        table: { category: 'Layout' },
        control: { type: 'boolean' },
    },
    anchorPosition: {
        description: 'Specifies which side of the screen the SideCanvas will appear from',
        table: { category: 'Layout' },
        control: { type: 'select', options: ['left', 'right', 'top', 'bottom'] },
    },
    width: {
        description: 'Width of the SideCanvas',
        table: { category: 'Size' },
        control: { type: 'text' },
    },
    fullHeight: {
        description: 'If true, SideCanvas takes the full height of the viewport',
        table: { category: 'Size' },
        control: { type: 'boolean' },
    },
    children: {
        description: 'Content inside the SideCanvas',
        table: { category: 'Content' }
    },
    // -----------------------------------
    id: { table: { disable: true } },
    story: { table: { disable: true } },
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