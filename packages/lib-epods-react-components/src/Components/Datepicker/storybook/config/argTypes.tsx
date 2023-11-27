import React from "react";

export const argTypes = {
    'aria-label': {
        description: '',
        table: {
            disable: true
        }
    },
    'aria-describedby': {
        description: '',
        table: {
            disable: true
        }
    },
    'aria-labelledby': {
        description: '',
        table: {
            disable: true
        }
    },
    displayValueAtRangeIndex: {
        description: '',
        table: {
            disable: true
        }
    },
    formatDisplayValue: {
        description: '',
        table: {
            disable: true
        }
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
    range: {
        description: 'Defines if the user can select a range of dates',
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
    excludeDates: {
        description: 'A list of dates to disable',
        table: {
            category: 'Options',
            type: {
                summary: 'Date()[]',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: undefined
    },
    filterDate: {
        description: 'A filter function (Date => boolean) that is called to check the disabled state of a day. If false is returned, the day is disabled.',
        table: {
            disable: true
        }
    },
    formatString: {
        description: 'String format passed to date-fns',
        table: {
            category: 'Theme and layout'
        }
    },
    highlightDate: {
        description: 'Indicates a highlighted date on hover and keyboard navigation',
        table: {
            disable: true
        }
    },
    includesDates: {
        description: 'A list array of selectable dates',
        table: {
            category: 'Options',
            type: {
                summary: 'Date()[]',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: undefined
    },
    locale: {
        description: 'A locale object. See date-fns for more details.',
        table: {
            disable: true
        }
    },
    mask: {
        description: 'Mask used for the text input that is passed to a react-input-mask',
        table: {
            disable: true
        }
    },
    maxDate: {
        description: 'A max date that is selectable',
        table: {
            category: 'Options',
            type: {
                summary: 'Date()',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: undefined
    },
    minDate: {
        description: 'A minimum date that is selectable',
        table: {
            category: 'Options',
            type: {
                summary: 'Date()',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: undefined
    },
    mountNode: {
        description: 'Sets an HTML element where the calendar will be mounted',
        table: {
            category: 'Options',
            type: {
                summary: 'Reference',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: undefined
    },
    monthsShown: {
        description: 'Number of months rendered in the calendar',
        table: {
            category: 'Theme and layout'
        },
        control: { type: 'number' }
    },
    onChange: {
        description: 'Calls an onChange event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { date: Date | Date[]; }) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onDayClick: {
        description: 'Calls an onDayClick event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { date: Date; event: Event; }) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onDayMouseLeave: {
        description: 'Calls an onDayMouseLeave event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { date: Date; event: Event; }) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onDayMouseOver: {
        description: 'Calls an onDayMouseOver event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { date: Date; event: Event; }) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onMonthChange: {
        description: 'Calls an onMonthChange event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { date: Date; }) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onYearChange: {
        description: 'Calls an onYearChange event',
        table: {
            category: 'Events',
            type: {
                summary: '((args: { date: Date; }) => any)',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
    },
    onClose: {
        description: 'Calls an onClose event',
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
    orientation: {
        description: 'Sets the orientation of the calendar when multiple months are displayed',
        table: {
            category: 'Options',
            type: {
                summary: 'Enum',
            },
            defaultValue: {
                summary: 'horizontal',
            }
        },
        control: { type: 'select', options: ['horizontal', 'vertical'] },
        defaultValue: 'horizontal'
    },
    peekNextMonth: {
        description: 'Defines if dates outside of the range of the current month are displayed',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },

        defaultValue: false
    },
    quickSelect: {
        description: 'Display select for quickly choosing date ranges. range must be true as well',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },

        defaultValue: false
    },
    quickSelectOptions: {
        description: 'TBD: Array of custom options (Array<{ id: string; beginDate: Date; endDate?: Date }>) displayed in the quick select. Overrides default options if provided',
        table: {
            category: 'Options',
            type: {
                summary: 'Array',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: undefined
    },
    timeSelectEnd: {
        description: 'Determines if TimePicker component will be enabled for end time',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },

        defaultValue: false
    },
    timeSelectStart: {
        description: 'Determines if TimePicker component will be enabled for start time',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },

        defaultValue: false
    },
    trapTabbing: {
        description: 'Defines if tabbing inside the calendar is circled within it',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },

        defaultValue: false
    },
    value: {
        description: 'Selected date',
        table: {
            category: 'Options',
            type: {
                summary: 'Date()',
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        defaultValue: undefined
    },
    placeholder: {
        description: 'Placeholder for the datepicker',
        table: {
            category: 'Theme and layout',
            type: {
                summary: 'String',
            },
            defaultValue: {
                summary: 'dd.mm.yyyy',
            }
        },
        control: { type: 'text' },
        defaultValue: false
    },
    required: {
        description: 'Renders component in a required state',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
            },
            defaultValue: {
                summary: false,
            }
        },

        defaultValue: false
    },
    //*/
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
    story: { table: { disable: true }, hide: true },
    'input-props': {
        description: '',
        table: {
            disable: true
        }
    },
}
