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

// TODO to review and update Code review guide
// export const Code_review_guide = () => {
//   return <MdPreview page={Code_review} />;
// };
