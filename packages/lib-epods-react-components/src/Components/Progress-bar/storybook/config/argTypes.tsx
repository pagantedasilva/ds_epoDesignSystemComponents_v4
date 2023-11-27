import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    value: {
        description: 'Progress bar value (between 0 to 100)',
        table: { category: 'Progress control' },
        control: { disable: true }
    },
    successValue: {
        description: 'Sets a custom completion value',
        table: { category: 'Progress control' }, defaultValue: 100
    },
    steps: {
        description: 'Defines the number of steps included in the progress bar',
        table: { category: 'Progress control' }
    },
    infinite: {
        description: 'Shows an infinite progress bar',
        table: { category: 'Theming and layout' }
    },
    size: {
        description: 'Defines the size of the component',
        table: { category: 'Theming and layout' }, options: ['small', 'large'], defaultValue: 'large'
    },
    barcolor: {
        description: 'Defines the colour of the progress bar',
        table: { category: 'Theming and layout' }, control: { type: 'color' }
    },
    showLabel: {
        description: 'Shows the progress bar label',
        table: { category: 'Content' }, defaultValue: true
    },
    getProgressLabel: {
        description: 'Allows a custom label to be displayed',
        table: {
            category: 'Methods',
            type: {
                summary: "((value: number, successValue: number) => ReactNode)",
            },
        },
        control: { disable: true }
    },
    // -----------------------------------
    id: { table: { disable: true } },
    story: { table: { disable: true } },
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