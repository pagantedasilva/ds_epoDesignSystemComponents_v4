import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type AvatarProps = ISmartProps;
export const Avatar = React.forwardRef(View);
