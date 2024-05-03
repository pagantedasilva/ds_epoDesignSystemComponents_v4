import React from "react";

export const argTypes = {
    readOnly: {
        description: 'Renders component in readOnly state',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: false,
                //detail: 'Something'
            }
        },
        defaultValue: false
    },
    error: {
        description: 'Renders component in error state',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: false,
                //detail: 'Something'
            }
        },
        defaultValue: false
    },
    disabled: {
        description: 'Renders the list in a disabled mode',
        table: {
            category: 'Control',
            type: {
                summary: 'Boolean',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: false,
                //detail: 'Something'
            }
        },
        defaultValue: false
    },
    positive: {
        description: 'Renders component in positive state',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: false,
                //detail: 'Something'
            }
        },
        defaultValue: false
    },
    firstUsage: {
        description: 'Renders component as a first user',
        table: {
            category: 'Options',
            type: {
                summary: 'Boolean',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: false,
                //detail: 'Something'
            }
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    overrides: {
        description: 'TBD',
        table: {
            disable: true
        }
    },
    searchValue: {
        description: 'TBD',
        table: {
            disable: true
        }
    },
    externalLink: {
        description: 'Defines the external link where a user is redirected',
        table: {
            disable: true
        }
    },
    externalLinkLabel: {
        description: 'Defines the label for an external link',
        table: {
            disable: true
        }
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
            category: 'Layout and content',
            type: {
                summary: '"mini" | "compact" | "default"',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'default',
                //detail: 'Something'
            }
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large']
        },
        defaultValue: 'default'
    },
    searchResult: {
        description: 'A list of dossiers returned from the search',
        table: {
            category: 'Layout and content',
            type: {
                summary: 'DossierOption[]',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
        defaultValue: [
            { label: 'EP123124', id: 'EP123124' },
            { label: 'EX1241321', id: 'EX1241321' },
            { label: 'EX1231381', id: 'EX1231381' },
            { label: 'EX1831321', id: 'EX1831321' },
            { label: 'EX2235324', id: 'EX2235324' },
            { label: 'EX1231321', id: 'EX1231321' },
            { label: 'EX1131321', id: 'EX1131321' },
            { label: 'EX4231329', id: 'EX4231329' },
            { label: 'EX1231321', id: 'EX1231321' },
            { label: 'EX1231323', id: 'EX1231323' },
        ],
    },
    recentOpenedDossiers: {
        description: 'Returns a list of recently opened dossiers. If unspecified, it will be handled internally.',
        table: {
            category: 'Layout and content',
            type: {
                summary: 'DossierOption[]',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
        defaultValue: [{ label: 'EX1231321', id: 'r1' }]
    },
    onSearchTrigger: {
        description: 'Callback to invoke when the search is triggered. If unspecified, the "searchResult" list will be filtered by the input value.',
        table: {
            category: 'Events',
            type: {
                summary: '(item: any) => void',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
    },
    onSelectDossier: {
        description: 'Callback to invoke when a dossier is selected',
        table: {
            category: 'Events',
            type: {
                summary: '(item: any) => void',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
    },
    initialValue: {
        description: 'Defines the default value of the input',
        table: {
            category: 'Control',
            type: {
                summary: 'String',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
        defaultValue: ''
    },
    'input-props': {
        description: 'TBD',
        table: {
            category: 'Control',
            type: {
                summary: 'Object',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
        defaultValue: {}
    },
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
}