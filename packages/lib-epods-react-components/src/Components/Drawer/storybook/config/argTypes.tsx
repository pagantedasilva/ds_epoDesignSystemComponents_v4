import React from "react";
import { getStorybookBaseTableConfig } from "src/Utilities/types/SharedProps";

export const playgroundArgTypes = {
    dettachable: {
        description: 'Sets the status of the drawer',
        table: {
            category: 'Control',
            type: {
                summary: "boolean'",
            },
        },
        control: { type: 'boolean' },
    },
    focusLock: {
        description: 'Defines if the focus can move out of the Drawer',
        table: {
            category: 'Control',
            type: {
                summary: "boolean'",
            },
        },
        control: { type: 'boolean' },
        defaultValue: true,
    },
    closeable: {
        description: 'If true, adds a close drawer icon button',
        table: { category: 'Control' },
        control: { type: 'boolean' },
        defaultValue: true
    },
    disableClearTooltip: {
        description: 'Clear tooltip is not displayed',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },
        defaultValue: false,
        control: { type: 'boolean' }
    },
    size: {
        description: 'Defines the size of the component',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'select', options: ['default', 'full', 'auto'] },
        defaultValue: 'auto'
    },
    offset: {
        description: 'Adds a margin on the top, for the content and the close button',
        table: { category: 'Control', },
        name: (
            <>
                {'offset'} <small style={{ color: '#666' }}>{'(e.g.: 50px)'}</small>
            </>
        ),
        control: { type: 'text' },
        defaultValue: '50px'
    },
    showBackdrop: {
        description: 'Whether the backdrop should be shown or not',
        table: { category: 'Control' },
        control: { type: 'boolean' },
        defaultValue: true
    },
    //removeBackdrop: { table: { category: 'Control' }, control: { type: 'boolean' }, defaultValue: false },
    zIndex: {
        description: 'Sets the z-index attribute',
        control: { type: 'text' },
        table: { category: 'Control' }
    },
    children: {
        description: '',
        table: { category: 'Content' }
    },
    maintitle: {
        description: 'Title on top of the drawer',
        table: {
            category: 'Content',
            type: {
                summary: 'ReactNode',
            },
        },
        control: { type: 'object' },
    },
    subtitle: {
        description: 'Subtitle on top of the drawer',
        table: {
            category: 'Content',
            type: {
                summary: 'ReactNode',
            },
        },
        control: { type: 'object' },
    },
    onBackdropClick: {
        description: 'Calls an onBackdropClick event',
        table: {
            category: 'Events',
            type: {
                summary: "((event: MouseEvent) => any)",
            },
        }
    },
    onClose: {
        description: 'Calls an onClose event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { closeSource?: "closeButton" | "backdrop" | "escape"; }) => any) | undefined',
            },
        }
    },
    onEscapeKeyDown: {
        description: 'Calls an onEscapeKeyDown event',
        table: {
            category: 'Events',
            type: {
                summary: "((event: KeyboardEvent) => any)",
            },
        }
    },
    noLateralMargins: {
        description: 'Removes the inner padding',
        table: { category: 'Control' },
        control: { type: 'boolean' },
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


export const argTypes = {
    disableClearTooltip: {
        description: 'Clear tooltip is not displayed',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'Boolean',
            },
        },
        defaultValue: false,
        control: { type: 'boolean' }
    },
    noLateralMargins: {
        description: 'Removes the inner padding',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
    },
    dettachable: {
        description: 'Sets the status of the drawer',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
    },
    zIndex: {
        description: 'Sets the z-index attribute',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'number',
            },
        },
        control: { type: 'text' },
    },
    offset: {
        description: 'Adds a margin on the top, for the content and the close button',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'string',
            },
        },
        control: { type: 'text' },
    },
    isOpen: {
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    anchor: {
        description: 'Window side from which the drawer originates',
        table: {
            table: { category: 'Content' },
            type: {
                summary: "'top', 'bottom', 'left', 'right'",
            },
        },
        control: { disable: true, type: 'select', options: ['top', 'bottom', 'left', 'right'] },
        defaultValue: 'left',
    },
    closeable: {
        description: 'If true, adds a close drawer icon button',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: true
    },
    size: {
        description: 'Defines the size of the component',
        table: {
            table: { category: 'Content' },
            type: {
                summary: '\'default\', \'full\', \'auto\'',
            },
        },
        control: { type: 'select', options: ['default', 'full', 'auto'] },
        defaultValue: 'default'
    },
    maintitle: {
        description: 'Title on top of the drawer',
        table: {
            category: 'Content',
            type: {
                summary: 'ReactNode',
            },
        },
        control: { type: 'object' },
    },
    subtitle: {
        description: 'Subtitle on top of the drawer',
        table: {
            category: 'Content',
            type: {
                summary: 'ReactNode',
            },
        },
        control: { type: 'object' },
    },
    showBackdrop: {
        description: 'Whether the backdrop should be shown or not',
        table: {
            table: { category: 'Content' },
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
    },
    children: { table: { category: 'Content' } },
    onBackdropClick: {
        description: 'Calls an onBackdropClick event',
        table: {
            category: 'Events',
            type: {
                summary: "((event: MouseEvent) => any)",
            },
        }
    },
    onClose: {
        description: 'Calls an onClose event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { closeSource?: "closeButton" | "backdrop" | "escape"; }) => any) | undefined',
            },
        }
    },
    onEscapeKeyDown: {
        description: 'Calls an onEscapeKeyDown event',
        table: {
            category: 'Events',
            type: {
                summary: "((event: KeyboardEvent) => any)",
            },
        }
    },
};