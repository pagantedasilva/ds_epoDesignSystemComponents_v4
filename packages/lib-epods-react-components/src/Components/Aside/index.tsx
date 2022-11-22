import React from 'react';
import { ISmartProps } from './types';
import { Aside as AsideView } from './view';

export type AsideProps = Omit<ISmartProps, 'css'>;

export const Aside = AsideView;
