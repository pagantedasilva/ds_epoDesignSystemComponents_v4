import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    widthExpanded: {
        description: 'Set the width when the sidebar is expanded',
        table: { category: 'Theme and layout' }, defaultValue: '300px'
    },
    defaultIsCollapsed: {
        description: 'Sets the default state (opened/collapsed) for the sidebar',
        table: { category: 'Theme and layout' }, defaultValue: true
    },
    collapseButtonPlacement: {
        description: 'Defines the placement of the collapse/expand button on the sidebar',
        table: { category: 'Theme and layout' }, options: ['top', 'bottom'], defaultValue: 'top'
    },
    fit: {
        description: '',
        table: { disable: true }
    },
    items: {
        description: '',
        table: { disable: true }
    },
    bottomGroup: {
        description: 'SidebarGroup that stays fixed at the bottom part of the sidebar (before the collapse button)',
        table: { disable: true }
    },
    onIsCollapsedChange: {
        description: 'Calls an onIsCollapsedChange event',
        table: { category: 'Events' }
    },
    hideCollapseButton: {
        description: 'Hides the collapse/expand button from the component',
        table: { category: 'Theme and layout' }, defaultValue: false
    },
    asOverlay: {
        description: 'Shows the sidebar as an overlay',
        table: { category: 'Theme and layout' }, defaultValue: false
    },
    expandAsOverlay: {
        description: 'Shows the sidebar as an overlay',
        table: { category: 'Theme and layout' }, defaultValue: false
    },
    onlyExpandOnClick: {
        description: 'Expands the sidebar only when clicked the expand button and not on hover',
        table: { category: 'Theme and layout' }, defaultValue: false
    },
    size: {
        description: 'Defines the size of the component based on a list of presets',
        table: { category: 'Theme and layout' },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large'],
        },
        default: 'default'
    },
    // -----------------------------------
    story: { table: { disable: true } },
    /* id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } }, */
}