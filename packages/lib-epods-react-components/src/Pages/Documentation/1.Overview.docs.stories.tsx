import React from 'react';
import { MdPreview } from './utils';
import History_guide from './markdown/WIP_DESIGN_SYSTEM_HISTORY.md';
import './style.scss';

export default {
  title: 'Documentation',
};

export const History = () => {
  return <MdPreview page={History_guide} />;
};
