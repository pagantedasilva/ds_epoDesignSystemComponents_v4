import React from 'react';
import { View } from './view';
import { TETHER_PLACEMENT } from '../Tooltip/types';

export type RoleIndicatorProps = {
  code?: string;
  name?: string;
  asBadge?: boolean;
  avatarProps?: any;
  nameProps?: any;
  truncateOnResize?: boolean;
  truncateOnSignal?: any;
  truncateOnIntervals?: boolean;
  clampHeight?: number;
  clampLine?: number;
  tooltipDelay?: number;
  refreshInterval?: number;
  letterBreak?: boolean;
  size?: 'default' | 'large' | 'compact' | 'mini';
  outlined?: boolean;
  onlyAvatar?: boolean;
  nameTooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  truncateTooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  minLength?: number;
  getText?: any;
  tooltipText?: string;
} & Omit<Omit<React.ComponentProps<'div'>, 'ref'>, 'css'>;

export const RoleIndicator = React.forwardRef(View);
