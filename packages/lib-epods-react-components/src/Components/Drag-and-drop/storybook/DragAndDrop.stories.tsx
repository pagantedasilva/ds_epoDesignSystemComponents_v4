import * as React from 'react';
import { DragAndDrop, DragAndDropProps } from '..';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

export default {
    title: 'Experimental/DragAndDrop',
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

export const DnDVertical = (args: DragAndDropProps) => {
    return (
        <DragAndDrop dndTemplate="Vertical" itemCount={10} />
    );
};

export const DnDHorizontal = (args: DragAndDropProps) => {
    return (
        <DragAndDrop dndTemplate="Horizontal" itemCount={10} />
    );
};

export const DnDGrid = (args: DragAndDropProps) => {
    return (
        <DragAndDrop dndTemplate="Grid" itemCount={0} columns={3} />
    );
};

export const DnDMultipleVertical = (args: DragAndDropProps) => {
    return (
        <DragAndDrop dndTemplate="MultipleVertical" itemCount={10} />
    );
};
