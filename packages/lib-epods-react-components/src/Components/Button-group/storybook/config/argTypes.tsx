import React from "react";

export const argTypes = {
    theme: {
        description: "Defines the variant of the component",
        table: {
            category: 'Theming and layout',
            disable: false,
            type: {
                summary: "'primary', 'secondary', 'tertiary', 'toggle'",
            },
            defaultValue: {
                summary: 'primary',
            }
        },
        type: {
            required: false,
        },
        defaultValue: 'primary',
        control: {
            type: 'select',
            options: ['primary', 'secondary', 'tertiary', 'toggle'],
        },
    },
    disabled: {
        description: "Renders component in disabled state",
        table: {
            category: 'Theming and layout',
            disable: false,
            type: {
                summary: "boolean",
            },
            defaultValue: {
                summary: false,
            }
        },
        type: {
            required: false,
        },
        defaultValue: false,
        control: { type: 'boolean' }
    },
    shape: {
        description: "Defines the shape of the component based on a list of presets",
        table: {
            category: 'Theming and layout',
            disable: false,
            type: {
                summary: "'default', 'pill', 'round', 'square', 'first', 'last'",
            },
            defaultValue: {
                summary: 'round',
            }
        },
        defaultValue: undefined,
        control: {
            type: 'select',
            options: ['default', 'pill', 'round', 'square', 'first', 'last'],
        },
    },
    size: {
        description: "Defines the size of the component based on a list of presets",
        table: {
            category: 'Theming and layout',
            disable: false,
            type: {
                summary: "'mini', 'compact', 'default'",
            },
            defaultValue: {
                summary: 'default',
            }
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default'],
        },
    },
    disableKeyboardSupport: {
        description: "Disables the arrow key focus management",
        table: {
            category: 'Theming and layout',
            disable: false,
            type: {
                summary: 'boolean',
            },
            defaultValue: {
                summary: false,
            }
        },
        control: {
            type: 'boolean'
        }
    },
    mode: {
        description: "Updates the onClick implementation. Changes keyboard shortcuts and role attributes",
        table: {
            category: 'Inherit properties',
            disable: true,
            type: {
                summary: "'radio', 'checkbox'",
            },
            defaultValue: {
                summary: 'radio',
            }
        },
        control: {
            type: 'select',
            options: ['radio', 'checkbox']
        },
    },
    orientation: {
        description: "TBD",
        table: {
            category: 'Theming and layout',
            disable: true,
            type: {
                summary: "'vertical', 'horizontal'",
            },
            defaultValue: {
                summary: 'horizontal',
            }
        },
        control: {
            type: 'select',
            options: ['vertical', 'horizontal']
        },
    },
    selected: {
        description: "Defines which buttons are selected",
        table: {
            category: 'Managed properties',
            disable: true,
            type: {
                summary: 'array',
            },
            defaultValue: {
                summary: '[]',
            }
        },
    },
    initialState: {
        description: "Set the initial state for the stateful variant of the component",
        table: {
            category: 'Managed properties',
            disable: true,
            type: {
                summary: 'number',
            },
            defaultValue: {
                summary: 'null',
            }
        },
    },
    columnGap: {
        description: "Defines the space between buttons",
        table: {
            category: 'Inherit properties',
            disable: false,
            type: {
                summary: 'string',
            },
            defaultValue: {
                summary: '0px',
            }
        },
    },
    onClick: {
        description: "Calls a onClick event",
        table: {
            category: 'Events',
            disable: false,
            type: {
                summary: '(e) => void',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },


    ariaLabel: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    story: { table: { disable: true }, hide: true },
    children: { table: { disable: true }, hide: true },
}