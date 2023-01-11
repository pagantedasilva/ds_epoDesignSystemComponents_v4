import React from 'react';
import { DndTemplateOptions } from './types';

export const Vertical: DndTemplateOptions = {
    layout: 'vertical',
};

export const Horizontal: DndTemplateOptions = {
    layout: 'horizontal',
};

export const Grid: DndTemplateOptions = {
    layout: 'grid',
};

export const getDndTemplate = (props: any) => {
    let dndStyle: any;

    switch (props.dndTemplate) {
        case 'Vertical':
            dndStyle = Vertical;
            break;

        case 'Horizontal':
            dndStyle = Horizontal;
            break;

        case 'Grid':
            dndStyle = Grid;
            break;

        default:
            dndStyle = {};
            break;
    }

    return dndStyle;
};