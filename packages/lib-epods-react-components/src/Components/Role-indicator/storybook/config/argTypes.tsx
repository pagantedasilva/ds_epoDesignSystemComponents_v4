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
    truncateOnResize: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: false
    },
    truncateOnSignal: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: true
    },
    truncateOnIntervals: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: false
    },
    letterBreak: {
        table: { category: 'Content' },
        control: { type: 'boolean' },
        defaultValue: false
    },
    clampHeight: {
        table: { disable: true },
        control: { type: 'number' },
        defaultValue: 40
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
    tooltipDelay: {
        table: { category: 'Content' },
        control: { type: 'number' },
        defaultValue: 1000
    },
    refreshInterval: {
        table: { category: 'Content' },
        control: { type: 'number' },
        defaultValue: 2000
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