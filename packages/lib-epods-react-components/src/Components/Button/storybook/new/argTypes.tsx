import React from "react";

export const argTypes = {
    theme: {
        description: 'Defines the variant of the component',
        defaultValue: 'primary',
        name: <>
            <h5 className="m-0 mb-xs">theme</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                summary: "String",
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['primary', 'secondary', 'tertiary', 'toggle', 'tertiary-phantom', 'toggle-phantom']
        }
    },
    size: {
        description: 'Defines the size variant of the component',
        defaultValue: 'default',
        name: <>
            <h5 className="m-0 mb-xs">size</h5>
            <div>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'radio',
            options: ['mini', 'compact', 'default', 'large']
        }
    },
    shape: {
        description: 'Defines the shape variant of the component',
        defaultValue: 'round',
        name: <>
            <h5 className="m-0 mb-xs">shape</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['default', 'pill', 'round', 'square', 'first', 'last'],
        }
    },
    buttongroupShape: {
        description: '',
        table: {
            disable: true
        }
    },
    isSelected: {
        description: 'Renders component in selected state',
        defaultValue: false,
        name: <>
            <h5 className="m-0 mb-xs">isSelected</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Status',
            disable: false,
            type: {
                summary: "Boolean",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'boolean',
        }
    },
    disabled: {
        description: 'Renders component in disabled state',
        defaultValue: false,
        name: <>
            <h5 className="m-0 mb-xs">disabled</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Status',
            disable: false,
            type: {
                summary: "Boolean",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'boolean',
        }
    },
    type: {
        description: 'Defines the type of the component', table: { disable: true }
    },
    ellipsis: {
        description: 'Utility for the responsiveness',
        defaultValue: false,
        name: <>
            <h5 className="m-0 mb-xs">ellipsis</h5>
            <div>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                summary: "Boolean",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'boolean',
        }
    },
    isLoading: {
        description: 'Defines if the button is in a loading (async) state',
        defaultValue: false,
        name: <>
            <h5 className="m-0 mb-xs">isLoading</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Status',
            disable: false,
            type: {
                summary: "Boolean",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'boolean',
        }
    },
    text: {
        description: 'Text within the button',
        defaultValue: "",
        name: <>
            <h5 className="m-0 mb-xs">text</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Layout',
            disable: false,
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'text',
        }
    },
    children: {
        description: 'Content of the button',
        defaultValue: "Button",
        name: <>
            <h5 className="m-0 mb-xs">children</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Layout',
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
        control: {
            type: 'text',
        }
    },
    iconBefore: {
        description: 'An icon rendered at the start of the button',
        defaultValue: "",
        name: <>
            <h5 className="m-0 mb-xs">iconBefore</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Layout',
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
        control: {
            type: 'text',
        }
    },
    iconAfter: {
        description: 'An icon rendered at the end of the button',
        defaultValue: "",
        name: <>
            <h5 className="m-0 mb-xs">iconAfter</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Layout',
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
        control: {
            type: 'text',
        }
    },
    $as: {
        description: 'Allows to create a link with a button appareance',
        defaultValue: "",
        name: <>
            <h5 className="m-0 mb-xs">$as</h5>
            <div>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Internal',
            disable: false,
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'text',
        }
    },
    startEnhancer: {
        description: 'A component rendered at the start of the button', table: { disable: true }
    },
    endEnhancer: {
        description: 'A component rendered at the end of the button', table: { disable: true }
    },
    parentTheme: {
        description: '', table: { disable: true }
    },
    groupPosition: {
        description: '', table: { disable: true }
    },
    id: { description: 'Sets the id attribute to the root or the main interactive element (if it exists)', table: { disable: true } },
    ref: { description: 'A ref to access the button', table: { disable: true } },
    href: { description: 'Sets the href attribute', table: { disable: true } },
    target: { description: 'Sets the target attribute', table: { disable: true } },
    onClick: {
        description: 'Calls an onClick event',
        defaultValue: "",
        name: <>
            <h5 className="m-0 mb-xs">onClick</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Events',
            disable: false,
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
        defaultValue: "",
        name: <>
            <h5 className="m-0 mb-xs">onFocus</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Events',
            disable: false,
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
        defaultValue: "",
        name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Events',
            disable: false,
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
    'root-ref': { description: '', table: { disable: true } },
    'root-role': { description: '', table: { disable: true } },
    'root-tabindex': { description: '', table: { disable: true } },
    'root-props': { description: '', table: { disable: true } },
    mode: { description: '', table: { disable: true } },
    key: { description: '', table: { disable: true } },
    className: { description: '', table: { disable: true } },
    story: { description: '', table: { disable: true } },
}