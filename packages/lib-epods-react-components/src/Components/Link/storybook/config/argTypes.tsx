import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    disabled: { table: { category: 'Theme and layout' } },
    iconBefore: { table: { category: 'Theme and layout' } },
    iconAfter: { table: { category: 'Theme and layout' }, defaultValue: 'open_in_new' },
    children: { table: { disable: true } },
    size: {
        table: { category: 'Theme and layout' },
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