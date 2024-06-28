export const argTypes = { 
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    activeIndex: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    onSelect: { table: { disable: true } },
    testId: { table: { disable: true } },
    ref: { table: { disable: true } },
    
    readOnly: {
        description: 'Whether the items are clickable or not',
        table: { category: 'Content', type: 'boolean' },
        control: { type: 'boolean' },
        defaultValue: false
    },
    model: {
        table: {category: 'Content'},
        control: {type: 'object'},
        defaultValue: [
            {
                label: 'Label 1'
            },
            {
                label: 'Label 2'
            },
            {
                label: 'Label 3'
            },
        ],
    },
    variant: {
        description: 'Defines the variant of the component',
        table: { category: 'Content', type: 'select' },
        control: { type: 'select', options: ['circle', 'square', 'square-number', 'circle-number'] },
        defaultValue: 'square-number',
        type: { summary: ['circle', 'square', 'square-number', 'circle-number'] }
    },
    placement: {
        description: 'Defines the position of the component',
        table: { category: 'Content', type: 'select' },
        control: { type: 'select', options: ['left', 'center'] },
        defaultValue: 'left',
        type: { summary: ['left', 'center'] }
    },
    size: {
        description: 'Defines the position of the component',
        table: { category: 'Content', type: 'select' },
        control: { type: 'select', options: ['default', 'large'] },
        defaultValue: 'default',
        type: { summary: ['default', 'large'] }
    },
}