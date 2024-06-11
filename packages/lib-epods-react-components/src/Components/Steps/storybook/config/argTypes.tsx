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
    defaultIcon: {
        description: 'Defines the icon on icon variants',
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: ''
    },
    customLabels: {
        description: 'Defines the labels of the steps',
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: 'Label 1, Label 2, Label 3, Label 4'
    },
    customIcons: {
        description: 'Defines the icons of the steps',
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: 'person, chair, cash, check'
    },
    model: {
        table: {category: 'Content'},
        control: {type: 'object'},
        defaultValue: [
            {
                icon: 'apps',
                label: 'Label 1'
            },
            {
                icon: 'mode_edit',
                label: 'Label 2'
            },
            {
                icon: 'home',
                label: 'Label 3'
            },
        ],
    },
    variant: {
        description: 'Defines the variant of the component',
        table: { category: 'Content', type: 'select' },
        control: { type: 'select', options: ['square-number', 'circle-number', 'square-icon'] },
        defaultValue: 'square-icon',
        type: { summary: ['square-number', 'circle-number', 'square-icon'] }
    }
}