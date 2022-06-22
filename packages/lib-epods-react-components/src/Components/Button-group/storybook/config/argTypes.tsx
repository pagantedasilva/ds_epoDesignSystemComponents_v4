import React from "react";

export const argTypes = {
    theme: {
        description: "Defines the variant of the component",
        table: { category: 'Theming and layout' },
        options: ['primary', 'secondary', 'tertiary', 'toggle'],
    },
    disabled: {
        description: "Renders component in disabled state",
        table: { category: 'Theming and layout' },
        control: { type: 'boolean' }
    },
    shape: {
        description: "Defines the shape of the component based on a list of presets",
        table: { category: 'Theming and layout' },
        control: { type: 'select', options: ['default', 'pill', 'round', 'square', 'first', 'last'], },
        options: ['default', 'pill', 'round', 'square', 'first', 'last'],
    },
    size: {
        description: "Defines the size of the component based on a list of presets",
        table: { category: 'Theming and layout' },
        control: { type: 'radio', options: ['mini', 'compact', 'default'], },
        options: ['mini', 'compact', 'default'],
    },
    disableKeyboardSupport: {
        description: "Disables the arrow key focus management",
        table: { category: 'Theming and layout' },
        control: { type: 'boolean' }
    },
    mode: {
        description: "Updates the onClick implementation. Changes keyboard shortcuts and role attributes",
        table: { disable: true, category: 'Managed properties' },
        control: { type: 'radio', options: ['radio', 'checkbox'] },
        options: ['radio', 'checkbox']
    },
    selected: {
        description: "Defines which buttons are selected",
        table: { disable: true }
    },
    initialState: {
        description: "Set the initial state for the stateful variant of the component",
        table: { disable: true }
    },
    columnGap: {
        description: "Defines the space between buttons",
        table: { disable: true }
    },
    onClick: {
        description: "Calls a onClick event",
        table: { disable: true }
    },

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