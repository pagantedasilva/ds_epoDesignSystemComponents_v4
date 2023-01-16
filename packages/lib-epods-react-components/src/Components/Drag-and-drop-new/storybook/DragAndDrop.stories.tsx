import * as React from 'react';
import { DragAndDrop, DragAndDropProps } from '..';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

export default {
    title: 'Experimental/DragAndDropNew',
    component: DragAndDrop,
    argTypes: {
        'aria-label': { table: { disable: true } },
        'aria-describedby': { table: { disable: true } },
        'aria-labelledby': { table: { disable: true } },
        displayValueAtRangeIndex: { table: { disable: true } },
        formatDisplayValue: { table: { disable: true } },
        disabled: { table: { category: 'Theme and layout' } },
        ...getStorybookFormTableConfig,
        ...getStorybookBaseTableConfig,
    },
    parameters: {
        actions: {},
        docs: {
            source: {
                type: 'code'
            },
            description: {
                component: '',
            },
        },
    },
};

export const DndKitLists = (args: DragAndDropProps) => {
    return (
        <DragAndDrop {...args} />
    );
};
