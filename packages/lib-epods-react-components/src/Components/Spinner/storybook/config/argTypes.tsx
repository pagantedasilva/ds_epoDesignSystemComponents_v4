import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    size: {
        description: 'Defines the size of the component based on a list of presets',
        table: { category: 'Theme and size' }, options: ['small', 'medium', 'large']
    },
    theme: {
        description: 'Defines the variant of the component',
        table: { category: 'Theme and size' }, options: ['default', 'error', 'warning', 'inherit']
    },
    loadingText: {
        description: 'For the medium and large spinner, shows a label',
        table: { category: 'Theme and size' }, control: { type: 'boolean' }
    },
    customSize: {
        description: 'Defines the size of the component',
        table: { category: 'Theme and size' }
    },
    customWidth: {
        description: 'TBD',
        table: { category: 'Theme and size' }
    },
    customTrackColor: {
        description: 'TBD',
        table: { category: 'Theme and size' }
    },
    customActiveColor: {
        description: 'TBD',
        table: { category: 'Theme and size' }
    },
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    className: { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
}
