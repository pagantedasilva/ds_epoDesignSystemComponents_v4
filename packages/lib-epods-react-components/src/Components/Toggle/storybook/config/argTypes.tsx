import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    justifyContentBetween: {
        table: {
            category: 'Non-properties'
        },
        control: {
            type: 'boolean'
        }
    },
    disabled: {
        description: 'Renders the list in a disabled mode',
        table: {
            category: 'Theme and layout',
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
    checked: {
        description: "Renders component in checked state",
        table: {
            category: 'Status',
            disable: false,
            type: {
                summary: 'boolean',
            },
            defaultValue: {
                summary: false,
            }
        },
        control: {
            type: 'boolean',
        },
        defaultValue: false
    },
    error: {
        description: 'Renders component in error state',
        table: {
            category: 'Theme and layout',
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
    labelPlacement: {
        description: "Determines how to position the label relative to the checkbox",
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: ['left', 'right'],
            },
            defaultValue: {
                summary: 'right',
            }
        },
        control: {
            type: 'select',
            options: ['left', 'right'],
        },
        defaultValue: 'right'
    },
    children: {
        description: "Label for the checkbox",
        table: {
            disable: true
        },
        defaultValue: 'Checkbox label'
    },
    innerLabels: {
        description: 'TBD',
        table: {
            category: 'Theme and layout'
        },
        control: {
            type: 'boolean'
        }
    },
    autoFocus: {
        description: "Sets the focus in the element on the first mount",
        table: {
            category: 'Theme and layout',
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
    required: {
        description: "Renders component in required state",
        table: {
            category: 'Theme and layout',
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
    onBlur: {
        description: "Calls an onBlur event",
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
    onChange: {
        description: "Calls an onChange event",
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
    onFocus: {
        description: "Calls an onFocus event",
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
    onMouseDown: {
        description: "Calls an onMouseDown event",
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
    onMouseUp: {
        description: "Calls an onMouseUp event",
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
    onMouseEnter: {
        description: "Calls an onMouseEnter event",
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
    onMouseLeave: {
        description: "Calls an onMouseLeave event",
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
    // -----------------------------------
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    inputRef: { table: { disable: true } },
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