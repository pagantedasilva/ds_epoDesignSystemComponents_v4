import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    placement: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: 'right',
        options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Controls how to position the popover relative to the target.',
        control: { type: 'select', options: ['top', 'bottom', 'left', 'right', 'auto'], }
    },
    size: {
        table: { category: 'Theming and layout' },
        description: 'Size of the popover',
        control: {
            type: 'select', options: ['mini', 'compact', 'default', 'large'], defaultValue: 'default'
        }
    },
    triggerType: {
        table: { disable: true, category: 'Control' },
        defaultValue: 'hover',
        options: ['hover', 'click'],
        control: { type: 'select', options: ['hover', 'click'], }
    },
    onMouseEnterDelay: {
        table: { category: 'Control' },
        defaultValue: '500',
        control: { type: 'number' }
    },
    onMouseLeaveDelay: {
        table: { category: 'Control' },
        defaultValue: '0',
        control: { type: 'number' }
    },
    anchorProps: { table: { disable: true } },
    overrides: { table: { disable: true } },
    inverted: { table: { disable: true } },
    apps: { table: { disable: true } },
    iconAfter: { table: { disable: true } },
    iconBefore: { table: { disable: true } },
    link: { table: { disable: true } },
    position: {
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
    anchor: { table: { disable: true } },
    BodyStyle: { table: { disable: true } },

    children: { table: { disable: true } },
    initialState: { table: { disable: true } },
    content: { table: { disable: true } },
    accessibilityType: { table: { disable: true } },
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
    dismissOnClickOutside: { table: { disable: true } },
    dismissOnEsc: { table: { disable: true } },
    ignoreBoundary: { table: { disable: true }, defaultValue: true },
    popperOptions: { table: { disable: true } },
    renderAll: {
        table: { category: 'Theming and layout', disable: false },
        defaultValue: false,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
        control: { type: 'boolean' }
    },
    isOpen: {
        table: { category: 'Theming and layout', disable: true },
        defaultValue: false,
        //options: ['top', 'bottom', 'left', 'right', 'auto'],
        description: 'Sets the status of the tooltip',
        control: { type: 'boolean' }
    },
    stateReducer: { table: { disable: true } },
    animateOutTime: { table: { disable: true } },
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
    // -----------------------------------
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    inputRef: { table: { disable: true } },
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