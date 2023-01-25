import React from "react";

export const argTypes = {
    icon: {
        description: 'Icon for the header',
        table: {
            category: 'Theme and layout'
        },
        defaultValue: 'home'
    },
    header: {
        description: 'Header of the card',
        table: {
            category: 'Content'
        },
        defaultValue: 'Card title'
    },
    hideHeader: {
        description: 'Hides the header',
        table: {
            category: 'Theme and layout'
        }
    },
    headerEllipsis: {
        description: 'Cuts the header text and adds "..." at the end',
        table: {
            category: 'Theme and layout'
        }
    },
    headerBackground: {
        description: 'Header background color',
        table: {
            category: 'Theme and layout'
        }
    },
    expanded: {
        description: 'Expands the card using all the available height',
        table: {
            disable: true
        }
    },
    hideSeparator: {
        description: 'Hides the horizontal separator of the header',
        table: {
            category: 'Theme and layout'
        }
    },
    children: {
        description: 'Content of the card',
        table: {
            category: 'Content'
        }
    },
    contentProps: {
        description: 'Injects properties',
        table: {
            category: 'Control',
            type: {
                summary: "Object",
            },
        }
    },
    contentStyles: {
        description: 'Injects styles',
        table: {
            category: 'Control',
            type: {
                summary: "Object",
            },
        }
    },
    // -----------------------------------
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
    story: { table: { disable: true }, hide: true },
}