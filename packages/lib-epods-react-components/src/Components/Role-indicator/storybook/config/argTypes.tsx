export const argTypes = {
    name: {
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: 'Really long username'
    },
    code: {
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: 'Exa',
    },    
    asBadge: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: false
    },    
    size: {
        table: { category: 'Content' },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large'],
        },
        defaultValue: 'mini'
    },    
    outlined: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: false
    },    
    onlyAvatar: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: false
    },
    avatarProps: {
        table: { category: 'Content' },
        control: { type: 'object' },
    },
    nameProps: {
        table: { category: 'Content' },
        control: { type: 'object' },
    },
    letterBreak: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: true
    },
    clampLine: {
        table: { category: 'Content' },
        control: { type: 'number' },
        defaultValue: 1
    },
    minLength: {
        table: { category: 'Content' },
        control: { type: 'number' },
        defaultValue: 3
    },
    tooltipText: {
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: ''
    },
    src: { table: { disable: true }, hide: true },
    theme: { table: { disable: true }, hide: true },
    story: { table: { disable: true }, hide: true },
}