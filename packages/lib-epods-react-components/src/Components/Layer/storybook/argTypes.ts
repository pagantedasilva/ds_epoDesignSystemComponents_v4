export const argTypes = {
    placement: {
        description: 'Defines the placement of the tooltip.',
        defaultValue: 'auto',
        control: { type: 'select', options: ['bottom', 'left', 'right', 'top', 'auto', 'bottomRight', 'rightBottom', 'topLeft', 'topRight', 'rightTop', 'bottomLeft', 'leftBottom', 'leftTop'] },
        table: {
            type: {
                summary: ['bottom', 'left', 'right', 'top', 'auto', 'bottomRight', 'rightBottom', 'topLeft', 'topRight', 'rightTop', 'bottomLeft', 'leftBottom', 'leftTop'],
            },
        },
    },
    size: {
        description: 'Defines the size of the tooltip.',
        table: {
            type: {
                summary: ["mini", "compact", "default", "large"],
            },
        },
        control: { type: 'select', options: ["mini", "compact", "default", "large"] },
        defaultValue: "default",
    },
    mouseTooltipLifetime: {
        description: 'Defines the lifetime of the tooltip in milliseconds.',
        type: 'number',
        defaultValue: '5000',
        table: {
            type: {
                summary: 'number',
            },
        },
        control: { type: 'number' },
    },
    mouseTooltipDelay: {
        description: 'Defines the delay before the tooltip appears in milliseconds.',
        type: 'number',
        defaultValue: '400',
        table: {
            type: {
                summary: 'number',
            },
        },
        control: { type: 'number' },
    },
    triggerType: {
        description: 'Defines the trigger type for the tooltip.',
        defaultValue: 'hover',
        control: { type: 'select', options: ['hover', 'click'], },
        table: {
            type: {
                summary: ['hover', 'click'],
            },
        },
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
};
