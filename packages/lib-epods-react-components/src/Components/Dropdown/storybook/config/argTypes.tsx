import React from "react";

export const argTypes = {
    preset: {
        description: 'Configuration for the dropdown',
        table: {
            category: 'Theme and layout',
            type: {
                summary: '"select" | "combo" | "multi" | "multi-tags" | "creatable"',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: {
            type: 'select',
            options: ['select', 'combo', 'multi', 'multi-tags', 'creatable']
        },
        defaultValue: undefined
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
        control: 'boolean',
        defaultValue: false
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
        control: 'boolean',
        defaultValue: false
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
        control: 'boolean',
        defaultValue: false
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
    placeholder: {
        description: 'Placeholder for the input',
        table: { disable: true }
    },
    textMultiSummary: {
        description: 'Special placeholder for the preset multi when the value is not empty',
        table: { category: 'Theme and layout' },
        control: { type: 'text' },
    },
    clearable: {
        description: 'Defines whether the select value can be cleared. If true, a clear icon is rendered when the value is set',
        table: { category: 'Theme and layout' }
    },
    isLoading: {
        description: 'Defines if the select is in a loading (async) state',
        table: { category: 'Theme and layout' }
    },
    maxDropdownHeight: {
        description: 'Sets max height of the dropdown list',
        table: { category: 'Theme and layout' }
    },
    itemBefore: {
        description: 'A component rendered at the start of the options',
        table: { disable: true }
    },
    itemAfter: {
        description: 'A component rendered at the end of the options',
        table: { disable: true }
    },
    type: {
        description: '',
        table: { category: 'Theme and layout' }
    },
    icon: {
        description: 'An icon rendered at the start of the select, while in search mode',
        table: { category: 'Theme and layout' }
    },
    autoFocus: {
        description: '',
        table: { disable: true }
    },
    backspaceRemoves: {
        description: '',
        table: { disable: true }
    },
    closeOnSelect: {
        description: '',
        table: { disable: true }
    },
    creatable: {
        description: '',
        table: { disable: true }
    },
    deleteRemoves: {
        description: '',
        table: { disable: true }
    },
    openOnClick: {
        description: '',
        table: { disable: true }
    },
    escapeClearsValue: {
        description: '',
        table: { disable: true }
    },
    startOpen: {
        description: '',
        table: { disable: true }
    },
    multi: {
        description: '',
        table: { disable: true }
    },
    noResultsMsg: {
        description: '',
        table: { disable: true }
    },
    searchable: {
        description: '',
        table: { disable: true }
    },
    badge: {
        description: '',
        table: { disable: true }
    },
    getOptionLabel: {
        description: 'A custom method to get a display value for a dropdown option',
        table: {
            category: 'Events',
            type: {
                summary: '(({ option: any }: any) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    getValueLabel: {
        description: 'A custom method to get a display value for a selected option',
        table: {
            category: 'Events',
            type: {
                summary: '(({ option: any }: any) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onBlur: {
        description: 'Calls an onBlur event',
        table: {
            category: 'Events',
            type: {
                summary: '((e: Event) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onBlurResetsInput: {
        description: 'Defines if the input value is reset to an empty string, when a blur event occurs in the select',
        table: {
            category: 'Events',
            type: {
                summary: 'boolean',
            },
            defaultValue: {
                summary: false,
            }
        },
        defaultValue: false
    },
    onChange: {
        description: 'Calls an onChange event',
        table: {
            category: 'Events',
            type: {
                summary: '((params: any) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onFocus: {
        description: 'Calls an onFocus event',
        table: {
            category: 'Events',
            type: {
                summary: '((event: FocusEvent) => void)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onInputChange: {
        description: 'Calls an onInputChange event',
        table: {
            category: 'Events',
            type: {
                summary: '((event: FormEvent) => void)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onCloseResetsInput: {
        description: 'Defines if the input value is reset to an empty string, when the dropdown is closed',
        table: {
            category: 'Events',
            type: {
                summary: 'boolean',
            },
            defaultValue: {
                summary: false,
            }
        },
        defaultValue: false
    },
    onSelectResetsInput: {
        description: 'Defines if the input value is reset to an empty string, when a selection is made',
        table: {
            category: 'Events',
            type: {
                summary: 'boolean',
            },
            defaultValue: {
                summary: false,
            }
        },
        defaultValue: false
    },
    onOpen: {
        description: 'Calls an open event',
        table: {
            category: 'Events',
            type: {
                summary: '(() => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onClose: {
        description: 'Calls a close event',
        table: {
            category: 'Events',
            type: {
                summary: '(() => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    mountNode: {
        description: '',
        table: { disable: true }
    },
    options: {
        description: '',
        table: { disable: true }
    },
    required: {
        description: '',
        table: { disable: true }
    },
    value: {
        description: '',
        table: { disable: true }
    },
    filterOptions: {
        description: '',
        table: { disable: true }
    },
    filterOutSelected: {
        description: '',
        table: { disable: true }
    },
    labelKey: {
        description: '',
        table: { disable: true }
    },
    valueKey: {
        description: '',
        table: { disable: true }
    },
    backspaceClearsInputValue: {
        description: '',
        table: { disable: true }
    },
    controlRef: {
        description: '',
        table: { disable: true }
    },
    PopoverProps: {
        description: '',
        table: { disable: true }
    },
    PopoverBodyProps: {
        description: '',
        table: { disable: true }
    },
    ControlContainerStyle: {
        description: '',
        table: { disable: true }
    },
    DropdownContainerStyle: {
        description: '',
        table: { disable: true }
    },
    DropdownStyle: {
        description: '',
        table: { disable: true }
    },
    IconsContainerStyle: {
        description: '',
        table: { disable: true }
    },
    dropdownTopElement: {
        description: '',
        table: { disable: true }
    },
    dropdownBottomElement: {
        description: '',
        table: { disable: true }
    },
    // -----------------------------------
    id: { table: { disable: true } },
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