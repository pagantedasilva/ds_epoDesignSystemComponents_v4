import React from 'react';
import { ISmartProps } from './types';
import { ExternalPanelView } from './view';

/**
 * Panel
 */
export type ExternalPanelProps = Omit<ISmartProps, 'css'>;

/**
 * Decoupled Panel
 */

export const ExternalPanel = ExternalPanelView;
