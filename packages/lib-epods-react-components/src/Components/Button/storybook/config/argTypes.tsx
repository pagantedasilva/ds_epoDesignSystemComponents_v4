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
                summary: 'primary',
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
        defaultValue: undefined,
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
                summary: 'default',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large']
        }
    },
    shape: {
        description: 'Defines the shape variant of the component',
        defaultValue: undefined,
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
                summary: 'round',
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
    /* buttongroupShape: {
        description: '',
        table: {
            disable: true
        }
    }, */
    isSelected: {
        description: 'Renders component in selected state',
        defaultValue: undefined,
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
                summary: false,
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
        defaultValue: undefined,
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
                summary: false,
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
        description: 'Defines the type of the component',
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">type</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Internal',
            disable: true,
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'button',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['submit', 'reset', 'button'],
        }
    },
    ellipsis: {
        description: 'Utility for the responsiveness',
        defaultValue: undefined,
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
                summary: false,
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
        defaultValue: undefined,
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
                summary: false,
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
        defaultValue: undefined,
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
        defaultValue: undefined,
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
        defaultValue: undefined,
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
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">$as</h5>
            <div>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Internal',
            disable: true,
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
        description: 'A component rendered at the start of the button',
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">startEnhancer</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Layout',
            disable: false,
            type: {
                summary: "ReactNode",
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
    endEnhancer: {
        description: 'A component rendered at the end of the button',
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">endEnhancer</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Layout',
            disable: false,
            type: {
                summary: "ReactNode",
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
    onClick: {
        description: 'Calls an onClick event',
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">onClick</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Events',
            disable: true,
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
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">onFocus</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Events',
            disable: true,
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
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Events',
            disable: true,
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
    story: { table: { disable: true }, hide: true },
    parentTheme: { table: { disable: true }, hide: true },
    groupPosition: { table: { disable: true }, hide: true },
    buttongroupShape: { table: { disable: true }, hide: true },
    key: { table: { disable: true }, hide: true },
    mode: { table: { disable: true }, hide: true },
}