import React from 'react';
import { View } from './view';

export type RoleIndicatorProps = {
    code?: string,
    name?: string,
    asBadge?: boolean,
    avatarProps?: any,
    nameProps?: any,
    truncateOnResize?: boolean,
    truncateOnSignal?: any,
    truncateOnIntervals?: boolean,
    clampHeight?: number,
    clampLine?: number,
    tooltipDelay?: number,
    refreshInterval?: number,
    letterBreak?: boolean,
    size?: string,
    outlined?: boolean,
    onlyAvatar?: boolean,
    minLength?: number,
} & Omit<Omit<React.ComponentProps<'div'>, 'ref'>, 'css'>;

export const RoleIndicator = React.forwardRef(View);
