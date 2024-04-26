import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    closeable: {
        description: 'If true, adds a close tag icon button',
        table: {
            category: 'Theme and layout',
            type: {
                summary: "Boolean",
            },
        }, control: { type: 'boolean' }
    },
    disabled: {
        description: 'Renders component in a disabled state',
        table: {
            category: 'Theme and layout',
            type: {
                summary: "Boolean",
            },
        }, control: { type: 'boolean' }
    },
    variant: {
        description: '',
        table: { category: 'Theme and layout', disable: true }
    },
    theme: {
        description: 'Defines the variant of the component',
        table: { category: 'Theme and layout' }, options: ['light', 'dark']
    },
    outline: {
        description: 'Renders a border',
        table: {
            category: 'Theme and layout',
            type: {
                summary: "Boolean",
            },
        }, control: { type: 'boolean' }
    },
    size: {
        description: '',
        table: { disable: true }
    },
    customColor: {
        description: '',
        table: { disable: true }
    },
    textColor: {
        description: '',
        table: { disable: true }
    },
    hoverColor: {
        description: '',
        table: { disable: true }
    },
    activeColor: {
        description: '',
        table: { disable: true }
    },
    actionIconColor: {
        description: '',
        table: { disable: true }
    },
    title: {
        description: '',
        table: { disable: true }
    },
    onActionClick: {
        description: 'Calls an onActionClick event',
        table: {
            category: 'Events',
            type: {
                summary: "((e: Event, children?: ReactNode) => void)",
            },
        }
    },
    onActionKeyDown: {
        description: 'Calls an onActionKeyDown event',
        table: {
            category: 'Events',
            type: {
                summary: "((e: Event, children?: ReactNode) => void)",
            },
        }
    },
    onClick: {
        description: 'Calls an onClick event',
        table: {
            category: 'Events',
            type: {
                summary: "((event: Event) => any)",
            },
        }
    },
    onKeyDown: {
        description: 'Calls an onKeyDown event',
        table: {
            category: 'Events',
            type: {
                summary: "((event: Event) => any)",
            },
        }
    },
    actionHoverColor: {
        description: 'The hover colour for the action button element',
        table: { disable: true }
    },
    actionActiveColor: {
        description: 'The active colour for the action button element',
        table: { disable: true }
    },
    story: { table: { disable: true } },
    id: { table: { disable: true } },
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