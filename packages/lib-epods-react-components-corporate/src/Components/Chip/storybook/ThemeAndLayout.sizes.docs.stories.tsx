import React from 'react';
import { Chip } from '..';

export default {
  title: 'Information/Chip/ThemeAndLayout/Sizes',
  component: Chip,
};

export const Sizes = () => {
  return (
    <>
      <div className="mb-s">
        <Chip size="tiny">Tiny</Chip>
        <Chip size="small">Small</Chip>
        <Chip size="medium">Medium</Chip>
      </div>
    </>
  );
};
