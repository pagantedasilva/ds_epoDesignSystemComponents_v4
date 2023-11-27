import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    range: {
        description: 'Example property',
        table: {
            category: 'Non properties'
        },
        defaultValue: false,
        control: { type: 'boolean' },
        name: (
            <>
                <b>{'Range'}</b> <small style={{ color: '#666' }}>{'Defines the value property as "[5]" or as "[5, 8]"'}</small>
            </>
        ),
    },
    kind: {
        description: 'Defines the variant of the component',
        table: {
            category: 'Theme and layout'
        },
        control: {
            type: 'select',
            options: ['circle', 'default']
        }
    },
    disabled: {
        description: 'Renders component in disabled state',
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
    value: {
        description: 'Value of the slider',
        table: {
            category: 'Control',
            type: {
                summary: 'number[]',
            },
            defaultValue: {
                summary: '[0]',
            }
        },
        control: { type: 'Object' }
    },
    min: {
        description: 'The minimum allowed value of the slider. This value cannot be larger than the maximum',
        table: {
            category: 'Control',
            type: {
                summary: 'Number',
            },
            defaultValue: {
                summary: '0',
            }
        },
        defaultValue: 0,
        control: { type: 'number' }
    },
    max: {
        description: 'The maximum allowed value of the slider. This value cannot be smaller than the minimum.',
        table: {
            category: 'Control',
            type: {
                summary: 'Number',
            },
            defaultValue: {
                summary: '10',
            }
        },
        defaultValue: 10,
        control: { type: 'number' }
    },
    step: {
        description: 'Specifies the granularity of the element\'s value',
        table: {
            category: 'Control',
            type: {
                summary: 'Number (Float)',
            },
            defaultValue: {
                summary: '1',
            }
        },
        defaultValue: 1,
        control: { type: 'number' }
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
    onFinalChange: {
        description: 'Calls an onFinalChange event',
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
