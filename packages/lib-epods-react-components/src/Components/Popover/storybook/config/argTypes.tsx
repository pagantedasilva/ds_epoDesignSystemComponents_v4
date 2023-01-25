import React from "react";

export const argTypes = {
    accessibilityType: {
        table: {
            disable: true,
            type: {
                summary: "'popover' | 'menu' | 'none'",
                //detail: 'something really really long',
                // type: 'popover' | 'menu' | 'none',
                defaultValue: 'none',
            },
            defaultValue: 'none',
            category: 'Theming and layout',
        },
        defaultValue: 'none',
        options: ['popover', 'menu', 'none'],
        description: 'Controls how this popover behaves for screen readers and other assistive devices',
        type: { name: 'string', required: false },
        control: { type: 'select', options: ['popover', 'menu', 'none'], }
    },
    focusLock: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: true,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'If true, focus will be locked to the popover contents',
        control: { type: 'boolean' }
    },
    autoFocus: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: false,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'If true, focus will shift to the first interactive element within the popover',
        control: { type: 'boolean' }
    },
    returnFocus: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: true,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.',
        control: { type: 'boolean' }
    },
    ignoreBoundary: {
        table: { category: 'Theming and layout' },
        defaultValue: false,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'If true, popover element will not avoid element boundaries',
        control: { type: 'boolean' }
    },
    onMouseEnterDelay: {
        table: { category: 'Theming and layout', disable: true },
        defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Number of milliseconds to wait before showing the popover after mouse enters the trigger element',
        control: { type: 'number' }
    },
    onMouseLeaveDelay: {
        table: { category: 'Theming and layout', disable: true },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Number of milliseconds to wait before hiding the popover after mouse leaves the trigger element',
        //control: { type: 'select' }
    },
    placement: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: 'right',
        options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Controls how to position the popover relative to the target.',
        control: { type: 'select', options: ['top', 'bottom', 'left', 'right', 'auto'], }
    },
    mountNode: {
        table: { category: 'Theming and layout', disable: true },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Defines where to mount the popover. It accepts an HTMLElement',
        //control: { type: 'select' }
    },
    animateOutTime: {
        table: { category: 'Theming and layout', disable: true },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Number of milliseconds used to fade out the popover',
        control: { type: 'number' }
    },
    popperOptions: {
        table: { category: 'Theming and layout', disable: true },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Popper options override https://popper.js.org/popper-documentation.html#Popper.Defaults.',
        //control: { type: 'select' }
    },
    renderAll: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: false,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
        control: { type: 'boolean' }
    },
    children: {
        table: { category: 'Theming and layout', disable: true },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'The content that will trigger the popover',
        //control: { type: 'select' }
    },
    content: {
        table: { category: 'Theming and layout', disable: true },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'The content of the popover',
        //control: { type: 'select' }
    },
    dismissOnClickOutside: {
        table: { disable: true, category: 'Theming and layout' },
        defaultValue: true,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Dismiss the popover when click outside of the popover itself',
        control: { type: 'boolean' }
    },
    dismissOnEsc: {
        table: { disable: true, category: 'Theming and layout' },
        defaultValue: true,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Dismiss the popover when click the escape key on a keyboard',
        control: { type: 'boolean' }
    },
    isOpen: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: false,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Sets the status of the popover',
        control: { disable: true }
    },
    initialState: {
        table: { category: 'Theming and layout', disable: true },
        defaultValue: { isOpen: false },
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Sets the initial state for the stateful-popover',
        //control: { type: 'select' }
    },
    onBlur: {
        table: { category: 'Events', disable: false },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Calls an onBlur event',
        //control: { type: 'select' }
    },
    onFocus: {
        table: { category: 'Events', disable: false },
        //defaultValue: 'auto',
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: '	Calls an onFocus event',
        //control: { type: 'select' }
    },
    onOpen: {
        table: { category: 'Events', disable: false },
        //defaultValue: 'auto',
        description: 'Calls an onOpen event',
        //control: { type: 'select' }
    },
    onClose: {
        table: { category: 'Events', disable: false },
        //defaultValue: 'auto',
        description: 'Calls an onClose event',
        //control: { type: 'select' }
    },
    size: {
        table: { category: 'Theming and layout' },
        description: 'Size of the popover',
        control: {
            type: 'select', options: ['mini', 'compact', 'default', 'large'], defaultValue: 'default'
        }
    },
    // --------------------------------
    showArrow: {
        description: 'Shows an arrow',
        table: {
            category: 'Theming and layout'
        },
        control: { type: 'boolean' },
        defaultValue: true
    },
    inverted: { table: { category: 'Experimental' } },
    BgColor: { table: { disable: true } },
    triggerType: { table: { disable: true } },
    stateReducer: { table: { disable: true } },
    overrides: { table: { disable: true } },
    anchorProps: { table: { disable: true } },
    // -----------------------------------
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
    /* -------------------------------------------- */
}