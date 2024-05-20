import { TETHER_PLACEMENT } from "baseui/layer";

export const argTypes = {
    nameTooltipPlacement: {
        description: 'Placement of the name tooltip.',
        table: {
            type: {
                summary: Object.values(TETHER_PLACEMENT),
            },
        },
        defaultValue: TETHER_PLACEMENT.right,
        control: { type: 'select', options: TETHER_PLACEMENT },
    },
    truncateTooltipPlacement: {
        description: 'Placement of the tooltip for truncated text.',
        table: {
            type: {
                summary: Object.values(TETHER_PLACEMENT),
            },
        },
        defaultValue: TETHER_PLACEMENT.right,
        control: { type: 'select', options: TETHER_PLACEMENT },
    },
    tooltipPlacement: {
        description: 'General tooltip placement.',
        table: {
            type: {
                summary: Object.values(TETHER_PLACEMENT),
            },
        },
        defaultValue: TETHER_PLACEMENT.right,
        control: { type: 'select', options: TETHER_PLACEMENT },
    },
    getText: {
        description: 'Function returning the display text.',
        table: {
            type: {
                summary: '(text: string) => void',
            },
        },
        control: { type: 'object' },
    },

    name: {
        description: 'Specifies the username text.',
        table: {
            category: 'Content',
            type: {
                summary: 'string',
            },
        },
        control: { type: 'text' },
        defaultValue: 'Really long username'
    },
    code: {
        description: 'Specifies the avatar text.',
        table: {
            category: 'Content',
            type: {
                summary: 'string',
            },
        },
        control: { type: 'text' },
        defaultValue: 'Exa',
    },
    asBadge: {
        description: 'Displays the content as a badge.',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    size: {
        description: 'Defines the size of the component.',
        table: {
            category: 'Content',
            type: {
                summary: ['mini', 'compact', 'default', 'large'],
            },
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large'],
        },
        defaultValue: 'mini'
    },
    outlined: {
        description: 'Determines if the component has an outline.',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    onlyAvatar: {
        description: 'Displays only the avatar.',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    avatarProps: {
        description: 'Additional properties for the avatar.',
        table: {
            category: 'Content',
            type: {
                summary: 'any',
            },
        },
        control: { type: 'object' },
    },
    nameProps: {
        description: 'Additional properties for the name.',
        table: {
            category: 'Content',
            type: {
                summary: 'any',
            },
        },
        control: { type: 'object' },
    },
    truncateOnResize: {
        description: 'Truncates the text on resize.',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    truncateOnSignal: {
        description: 'Truncates the text based on a signal.',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: true
    },
    truncateOnIntervals: {
        description: 'Truncates the text at intervals.',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    letterBreak: {
        description: 'Enables breaking at letters.',
        table: {
            category: 'Content',
            type: {
                summary: 'Boolean',
            },
        },
        control: { type: 'boolean' },
        defaultValue: false
    },
    clampHeight: {
        description: 'Sets the clamp height.',
        table: {
            disable: true,
            type: {
                summary: 'height',
            },
        },
        control: { type: 'number' },
        defaultValue: 40
    },
    clampLine: {
        description: 'Sets the number of lines for clamping.',
        table: {
            category: 'Content',
            type: {
                summary: 'lines',
            },
        },
        control: { type: 'number' },
        defaultValue: 1
    },
    minLength: {
        description: 'Sets the minimum length of the text.',
        table: {
            category: 'Content',
            type: {
                summary: 'number',
            },
        },
        control: { type: 'number' },
        defaultValue: 3
    },
    tooltipDelay: {
        description: 'Delay before showing the tooltip, in milliseconds.',
        table: {
            category: 'Content',
            type: {
                summary: 'miliseconds',
            },
        },
        control: { type: 'number' },
        defaultValue: 1000
    },
    refreshInterval: {
        description: 'Interval for refreshing the tooltip, in milliseconds.',
        table: {
            category: 'Content',
            type: {
                summary: 'miliseconds',
            },
        },
        control: { type: 'number' },
        defaultValue: 2000
    },
    tooltipText: {
        description: 'Text to display in the tooltip.',
        table: {
            category: 'Content',
            type: {
                summary: 'string',
            },
        },
        control: { type: 'text' },
        defaultValue: ''
    },

    src: { table: { disable: true }, hide: true },
    theme: { table: { disable: true }, hide: true },
    story: { table: { disable: true }, hide: true },
}