export const argTypes = {
    checked: {
        description: "Renders component in checked state",
        table: {
            category: 'Status properties',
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
    isListItem: {
        description: "Renders as a list item",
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
            type: 'boolean',
        },
        defaultValue: false
    },
    disabled: {
        description: "Renders component in disabled state",
        table: {
            category: 'Status properties',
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
        description: "Renders component in error state",
        table: {
            category: 'Status properties',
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
    isIndeterminate: {
        description: "Renders component in indeterminate state",
        table: {
            category: 'Status properties',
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
    size: {
        description: "Defines the size of the checkbox label based on a list of presets",
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: ['mini', 'compact', 'default', 'large'],
            },
            defaultValue: {
                summary: 'default',
            }
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large'],
        },
        defaultValue: 'default'
    },
    checkboxSize: {
        description: "Defines the size of the component based on a list of presets",
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: ['mini', 'compact', 'default', 'large'],
            },
            defaultValue: {
                summary: 'default',
            }
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large'],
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
    labelClassName: {
        description: "Injects CSS classes to the label HTML item",
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: 'string',
            },
            defaultValue: {
                summary: '',
            }
        },
        control: {
            type: 'text',
        },
        defaultValue: '',
    },
    checkmarkIcon: {
        description: "Defines custom icon to replace the check box",
        table: {
            disable: true
        }
    },
    checkmarkIconActive: {
        description: "Defines the custom icon colour to replace the check box when checked",
        table: {
            disable: true
        }
    },
    labelPlacement: {
        description: "Determines how to position the label relative to the checkbox",
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: ['left', 'right', 'bottom', 'top'],
            },
            defaultValue: {
                summary: 'right',
            }
        },
        control: {
            type: 'select',
            options: ['left', 'right', 'bottom', 'top'],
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
    description: {
        description: "Renders a description below the label",
        table: {
            category: 'Theme and layout',
            disable: false,
            type: {
                summary: 'ReactNode',
            },
            defaultValue: {
                summary: '',
            }
        },
        defaultValue: 'Optional text',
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
    required: {
        description: "Renders component in required state",
        table: {
            disable: true
        }
    },
    title: {
        description: "",
        table: {
            disable: true
        }
    },
    inputRef: {
        description: "A reference to access an input element",
        table: {
            disable: true
        }
    },
    // -----------------------------------
    id: {
        description: "",
        table: {
            disable: true
        }
    },
    ref: {
        description: "",
        table: {
            disable: true
        }
    },
    className: {
        description: "",
        table: {
            disable: true
        }
    },
    'root-ref': {
        description: "",
        table: {
            disable: true
        }
    },
    'root-role': {
        description: "",
        table: { disable: true }
    },
    'root-tabindex': {
        description: "",
        table: { disable: true }
    },
    'root-props': {
        description: "",
        table: { disable: true }
    },
    name: {
        description: "",
        table: { disable: true }
    },
    tabIndex: {
        description: "",
        table: { disable: true }
    },
    'input-props': {
        description: "",
        table: { disable: true }
    },
    story: { table: { disable: true }, hide: true },
}