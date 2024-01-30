import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    disabled: {
        description: 'Renders the radio group in a disabled mode',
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
    required: {
        description: 'Renders component in required state',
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
    align: {
        description: 'How to position radio buttons in the group',
        table: {
            category: 'Theme and layout',
            type: {
                summary: "'horizontal', 'vertical'",
            },
            defaultValue: {
                summary: 'vertical',
            }
        },
        control: {
            type: 'select',
            options: ['horizontal', 'vertical']
        }
    },
    children: {
        description: 'Radio buttons within the RadioGroup',
        table: {
            category: 'Theme and layout',
            type: {
                summary: "ReactNode",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: { disable: true }
    },
    items: {
        description: 'Array of radio button components',
        table: {
            category: 'Theme and layout',
            type: {
                summary: `{
    label: string;
    value: string;
    description?: string;
    disabled?: boolean;
}[]`,
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: [
            {
                description: 'A description.',
                label: 'label 001',
                value: '1'
            },
            {
                description: 'A medium description.',
                label: 'label 002',
                value: '2'
            },
            {
                label: 'label 003',
                value: '3'
            }
        ]
    },
    value: {
        description: 'Passed to the input element value attribute',
        table: {
            category: 'Control',
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        }
    },
    size: {
        description: 'Defines the size of the component based on a list of presets',
        table: {
            category: 'Theme and layout',
            type: {
                summary: '"mini" | "compact" | "default"',
            },
            defaultValue: {
                summary: 'default',
            }
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default']
        },
        defaultValue: 'default'
    },
    textDisplayMode: {
        description: 'Controls how the text is displayed: either truncated or wrapped into multiple lines',
        table: {
            category: 'Theme and layout',
            type: {
                summary: '"truncated" | "wrapped"',
            },
            defaultValue: {
                summary: 'truncated',
            }
        },
        control: {
            type: 'select',
            options: ['truncated', 'wrapped']
        },
        defaultValue: 'truncated'
    },
    autoFocus: {
        description: 'Sets focus when the component is rendered',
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
    onBlur: {
        description: 'Calls an onBlur event',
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
    onChange: {
        description: 'Calls an onChange event',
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
    legend: {
        description: '',
        table: {
            disable: true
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