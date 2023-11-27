import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    theme: {
        description: 'Defines the variant of the component',
        table: {
            category: 'Layout and content',
            type: {
                summary: '"primary" | "secondary" | "tertiary" | "toggle"',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'primary',
                //detail: 'Something'
            }
        },
        control: {
            type: 'select',
            options: ['primary', 'secondary', 'tertiary', 'toggle']
        },
        defualtValue: 'primary'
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
    labeledBy: {
        description: 'Defines whether the main button will include an icon, text label or both',
        table: {
            category: 'Control and layout',
            type: {
                summary: "'icon' | 'label' | 'icon-label'",
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'icon-label',
                //detail: 'Something'
            },
        },
        defaultValue: 'icon-label',
        control: {
            type: 'select',
            options: ['label', 'icon', 'icon-label'],
        },

    },
    labelFromOptions: {
        description: 'TBD',
        table: {
            category: 'Control and layout',
            type: {
                summary: 'Object',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: {},
                //detail: 'Something'
            }
        },
        defaultValue: {}
    },
    toogleActionButton: {
        description: 'TBD',
        table: {
            category: 'Control and layout',
            type: {
                summary: 'Object',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: {},
                //detail: 'Something'
            }
        },
        defaultValue: {}
    },
    hideSelected: {
        description: 'TBD',
        table: {
            category: 'Control and layout',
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
    label: {
        description: 'Text within the button',
        table: {
            category: 'Control and layout',
            type: {
                summary: 'String',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
    },
    icon: {
        description: 'A custom icon rendered on the button',
        table: {
            category: 'Control and layout',
            table: {
                category: 'Control and layout',
                type: {
                    summary: 'String',
                    //detail: 'something really really long',
                },
                defaultValue: {
                    summary: 'undefined',
                    //detail: 'Something'
                }
            },
        },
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
    onItemSelect: {
        description: 'Calls an onItemSelect event',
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
        defaultValue: undefined
    },
    onClickActionButton: {
        description: 'Calls an onClickActionButton event',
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
        defaultValue: undefined
    },
    items: {
        description: 'Array of dropdown options',
        table: {
            category: 'Events',
            type: {
                summary: '{ id?: string; label?: string; icon?: string | boolean }[]',
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'undefined',
                //detail: 'Something'
            }
        },
        defaultValue: undefined
    },
    optionsButtonProps: {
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
    actionButtonProps: {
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
    story: { table: { disable: true }, hide: true },
}
