export const argTypes = { 
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    activeIndex: { table: { disable: true } },
    model: { table: { disable: true } },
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
    icon: {
        description: 'Defines the icon on icon variants',
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: "mode_edit"
    },
    variant: {
        description: 'Defines the variant of the component',
        table: { category: 'Content', type: 'select' },
        control: { type: 'select', options: ['square-number', 'circle-number', 'square-icon'] },
        defaultValue: 'Square',
        type: { summary: ['square-number', 'circle-number', 'square-icon'] }
    }
}