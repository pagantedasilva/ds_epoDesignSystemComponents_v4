import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    height: {
        description: 'Defines the height of the component',
        table: { category: 'Layout' },
        control: { type: 'text' },
        name: (
            <>
                {'height'} <small style={{ color: '#666' }}>{'(e.g.: 100px)'}</small>
            </>
        ),
        defaultValue: '100px'
    },
    width: {
        description: 'Defines the width of the component',
        table: { category: 'Layout' },
        control: { type: 'text' },
        name: (
            <>
                {'width'} <small style={{ color: '#666' }}>{'(e.g.: 200px)'}</small>
            </>
        ),
        defaultValue: '200px'
    },

    rows: {
        description: 'Number of sub-elements in the skeleton root',
        table: { category: 'Layout' },
        control: { type: 'number' }
    },
    rowHeight: {
        description: 'Defines the height of a row',
        table: { category: 'Layout' },
        control: { type: 'text' },
        name: (
            <>
                {'rowHeight'} <small style={{ color: '#666' }}>{'(e.g.: 20px)'}</small>
            </>
        ),
    },
    borderRadius: {
        description: 'Defines the border radius of the component',
        table: { category: 'Layout' },
        control: { type: 'text' },
        name: (
            <>
                {'borderRadius'} <small style={{ color: '#666' }}>{'(e.g.: 4px)'}</small>
            </>
        ),
    },
    animation: {
        description: 'If true, the skeleton is animated',
        table: { category: 'Behaviour' }, defaultValue: true
    },
    overrides: { table: { disable: true } },
    story: { table: { disable: true, category: 'Root item properties' } },
    id: { table: { disable: true, category: 'Root item properties' } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    mode: { table: { disable: true } },
    key: { table: { disable: true } },
    className: { table: { disable: true } },
}