import React from 'react';
import { TPinMode } from './types';

export const hasContainerSizes = (sizes: number[] | undefined): boolean => Array.isArray(sizes) && sizes.length === 3;

export const initialPinState = (pinMode: TPinMode): boolean => {
  return pinMode ? pinMode.default : false;
};

export const getPageXFromEvent = (
  event: React.DragEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>
): number => {
  if ('changedTouches' in event) {
    return event.changedTouches?.length ? event.changedTouches[0].pageX : 0;
  }
  return event.pageX;
};
