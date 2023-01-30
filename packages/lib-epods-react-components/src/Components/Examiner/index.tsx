import React from 'react';
import { View } from './view';

export type ExaminerProps = {
    code?: string,
    name?: string,
    avatarProps?: any,
    nameProps?: any,
    truncateOnResize?: boolean,
    truncateOnSignal?: any,
    truncateOnIntervals?: boolean,
    clampHeight?: number,
    clampLine?: number,
    tooltipDelay?: number,
    refreshInterval?: number,
    letterBreak?: boolean
} & Omit<React.ComponentProps<'div'>, 'ref'>;

export const Examiner = React.forwardRef(View);
