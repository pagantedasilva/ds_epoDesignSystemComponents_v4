import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

export type AccordionProps = Omit<ISmartProps, 'css'>;

export const Accordion = View;
