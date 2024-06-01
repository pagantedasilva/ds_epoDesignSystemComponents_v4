export const argTypes = {
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    activeIndex: { table: { disable: true } },
    // model: { table: { disable: true } },
    // readOnly: {
    //     description: 'Whether the items are clickable or not',
    //     table: {
    //         category: 'Content',
    //         type: 'boolean'
    //     },
    //     type: 'boolean',
    //     defaultValue: false
    // },
    readOnly: { table: { disable: true } },
    icon: {
        description: 'Defines the icon on icon variants',
        table: { category: 'Content' }, control: { type: 'text' }, defaultValue: "mode_edit"
    },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    onSelect: { table: { disable: true } },
    testId: { table: { disable: true } },
    variant: {
        description: 'Defines the variant of the component',
        table: {
            category: 'Content',
            type: 'select'
        },
        type: {
            summary: ['square-number', 'circle-number', 'square-icon'],
        },
        options: ['square-number', 'circle-number', 'square-icon'],
        defaultValue: 'Square'
    },
    ref: { table: { disable: true } },
}