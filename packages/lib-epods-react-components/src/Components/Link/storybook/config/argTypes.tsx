export const argTypes = {
    disabled: { 
        table: { category: 'Theme and layout' }, 
        description: "Renders component in disabled state", 
        type: {summary: "boolean"}, 
        control: { type: "boolean" } 
    },
    iconBefore: { 
        table: { category: 'Theme and layout' }, 
        control: { type: "text" },
        description: "An icon rendered at the start of the input", 
        type: {summary: "ReactNode"},
    },
    iconAfter: { 
        table: { category: 'Theme and layout' }, 
        description: "An icon rendered at the end of the input", 
        control: { type: "text" },
        type: {summary: "ReactNode"}, 
        defaultValue: 'open_in_new' 
    },
    children: { table: { disable: true } },
    size: {
        table: { category: 'Theme and layout' },
        description: "Sizes of the link",
        type: {summary: "string"},
        control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
        defaultValue: 'default'
    },
    as: {
        table: {
            category: 'Theme and layout',
            type: {
                summary: `e.g. 'button'`,
            },
        },
        control: { type: 'text' }
    },
    // -----------------------------------
    to: { table: { disable: true } },
    story: { table: { disable: true } },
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
}