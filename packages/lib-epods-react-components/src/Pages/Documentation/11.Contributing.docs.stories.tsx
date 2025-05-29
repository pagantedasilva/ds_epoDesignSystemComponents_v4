import React from 'react';
import { MdPreview } from './utils';
import Contributing from './markdown/Contributing/CONTRIBUTING.md';
import './style.scss';

export default {
  title: 'Documentation/Contributing',
};

export const Contributing_guide = () => {
  return <MdPreview page={Contributing} />;
};
