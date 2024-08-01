import React from "react";

export const argTypes = {
    theme: {
        description: 'Define the colour code for a feedback variant',
        table: { category: 'Theming and layout' },
        control: { type: 'select', options: ['positive', 'info', 'warning', 'negative'] },

    },
    closeable: {
        description: 'If true, adds a close feedback icon button',
        table: { category: 'Theming and layout' },
        type: 'boolean'
    },
    disableClearTooltip: {
        description: 'Clear tooltip is not displayed',
        table: {
            table: { category: 'Theming and layout' },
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
    displayBlock: {
        description: 'Displays the component as a block HTML element',
        table: { category: 'Theming and layout' },
        type: 'boolean'
    },
    displayTitleOnTooltip: {
        description: 'Moves the title text to the tooltip',
        table: { category: 'Theming and layout' }
    },
    noEllipsis: {
        description: 'Removes the truncation',
        table: { category: 'Theming and layout' }
    },
    multiline: {
        description: 'Allows to show text in multiiple lines',
        table: { category: 'Theming and layout' }
    },
    autoHideDuration: {
        description: 'The number of milliseconds to wait before automatically dismissing a feedback message. This behaviour is disabled when the value is set to 0.',
        table: { category: 'Theming and layout' },
        type: 'number',
        name: (
            <>
                {'autoHideDuration'} <small style={{ color: '#666' }}>{'(ms)'}</small>
            </>
        ),
    },
    title: {
        description: 'Title text that appears in bold',
        table: { category: 'Content' },
        defaultValue: " "
    },
    text: {
        description: 'Main text that displays the feedback message',
        table: { category: 'Content' },
        defaultValue: 'This is an example of a feedback message',
    },
    hideIcon: {
        description: 'Hides the icons',
        table: { disable: true }
    },
    externalLink: {
        description: 'Link configuration object',
        table: { disable: true }
    },
    link: {
        description: 'Link configuration object',
        table: { category: 'Content' },
        defaultValue: { text: `Undo`, url: 'javascript:void(0)' }
    },
    children: {
        description: 'Additional uncontrolled elements to render',
        table: { disable: true }
    },
    onClose: {
        description: 'Calls an onClose event',
        /* name: <>
            <h5 className="m-0 mb-xs">onFocus</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
        table: {
            category: 'Events',
            type: {
                summary: "(event) => void",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            disable: true,
        }
    },
    onFocus: {
        description: 'Calls an onFocus event',
        /* name: <>
            <h5 className="m-0 mb-xs">onFocus</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
        table: {
            category: 'Events',
            type: {
                summary: "(event) => void",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            disable: true,
        }
    },
    onBlur: {
        description: 'Calls an onBlur event',
        /* name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
        table: {
            category: 'Events',
            type: {
                summary: "(event) => void",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            disable: true,
        }
    },
    onMouseEnter: {
        description: 'Calls an onMouseEnter event',
        /* name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
        table: {
            category: 'Events',
            type: {
                summary: "(event) => void",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            disable: true,
        }
    },
    onMouseLeave: {
        description: 'Calls an onMouseLeave event',
        /* name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
        table: {
            category: 'Events',
            type: {
                summary: "(event) => void",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            disable: true,
        }
    },
    // -----------------------------------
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