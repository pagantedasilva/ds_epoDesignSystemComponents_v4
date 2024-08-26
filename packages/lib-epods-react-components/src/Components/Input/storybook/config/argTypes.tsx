import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    disabled: {
        description: 'Renders the input in a disabled mode',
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
    readOnly: {
        description: 'Renders component in readonly state',
        table: {
            category: 'Theme and layout',
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },
        defaultValue: false
    },
    iconBefore: {
        description: 'An icon rendered at the start of the input',
        defaultValue: undefined,
        /* name: <>
            <h5 className="m-0 mb-xs">iconBefore</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: "ReactNode | String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: { type: 'text' }
    },
    iconAfter: {
        description: 'An icon rendered at the end of the input',
        defaultValue: undefined,
        /* name: <>
            <h5 className="m-0 mb-xs">iconAfter</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: "ReactNode | String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: { type: 'text' }
    },
    placeholder: {
        description: 'Placeholder for the input',
        table: {
            category: 'Theme and layout'
        },
        defaultValue: 'Placeholder',
        control: { type: 'text' }
    },
    positive: {
        description: 'Renders component in positive state',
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
    warning: {
        description: 'Renders component in warning state',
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
    clearable: {
        description: 'If true, a clear input icon button is added',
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
    disableClearTooltip: {
        description: 'Clear tooltip is not displayed',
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
    size: {
        description: 'Defines the size of the component based on a list of presets',
        table: {
            category: 'Theme and layout',
            type: {
                summary: '"mini" | "compact" | "default" | "large"',
            },
            defaultValue: {
                summary: 'default',
            }
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large']
        },
        defaultValue: 'default'
    },
    type: {
        description: 'Sets the type attribute',
        table: {
            category: 'Theme and layout',
            type: {
                summary: "'text', 'number', 'password', 'color'",
            },
            defaultValue: {
                summary: 'text',
            }
        },
        defaultValue: 'text',
        control: { type: 'select', options: ['text', 'number', 'password', 'color'] }
    },
    value: {
        description: 'The value of the input',
        table: { disable: true }
    },
    clearOnEscape: {
        description: 'If true, clears the input when the Escape button is pressed with the input focused',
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
    inputMode: {
        description: 'Hint for the type of data that might be entered by the user while editing the element or its contents',
        table: { disable: true }
    },
    pattern: {
        description: 'A regex that is used to validate the input on form submission',
        table: {
            category: 'Theme and layout',
            type: {
                summary: 'String',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: false,
        control: { type: 'text' }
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
    autoComplete: {
        description: 'Determines if the browser should provide value suggestions',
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
    max: {
        description: 'Maximum value when used as input type=number',
        table: {
            category: 'Theme and layout',
            type: {
                summary: 'Number',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: { type: 'number' }
    },
    maxLength: {
        description: 'Maximum number of characters accepted in the input',
        table: {
            category: 'Theme and layout',
            type: {
                summary: 'Number',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: { type: 'number' }
    },
    min: {
        description: 'Minimum value when used as input type=number',
        table: {
            category: 'Theme and layout',
            type: {
                summary: 'Number',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: { type: 'number' }
    },
    asTitle: {
        description: 'Render the input as an editable title',
        table: {
            category: 'Theme and layout',
            type: {
                summary: '"h1" | "h2" | "h3" | "h4" | "h5"',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: {
            type: 'select',
            options: [undefined, "h1", "h2", "h3", "h4", "h5"]
        },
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
    onChange: {
        description: 'Calls an onChange event',
        /* name: <>
            <h5 className="m-0 mb-xs">onChange</h5>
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
    onKeyDown: {
        description: 'Calls an onKeyDown event',
        /* name: <>
            <h5 className="m-0 mb-xs">onKeyDown</h5>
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
    onKeyPress: {
        description: 'Calls an onKeyPress event',
        /* name: <>
            <h5 className="m-0 mb-xs">onKeyPress</h5>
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
    onKeyUp: {
        description: 'Calls an onKeyUp event',
        /* name: <>
            <h5 className="m-0 mb-xs">onKeyUp</h5>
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
    inputRef: {
        description: '',
        table: { disable: true }
    },
    'aria-errormessage': {
        description: '',
        table: { disable: true }
    },
    'aria-describedby': {
        description: '',
        table: { disable: true }
    },
    'aria-label': {
        description: '',
        table: { disable: true }
    },
    'aria-labelledby': {
        description: '',
        table: { disable: true }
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