import React from 'react';
import { Chip } from '..';

export default {
  title: 'Information/Chip/ThemeAndLayout/Themes',
  component: Chip,
};

export const Themes = () => {
  return (
    <>
      <div className="mb-s">
        <Chip theme="light" size="medium">
          Light
        </Chip>
        <Chip theme="dark" size="medium">
          Dark
        </Chip>
      </div>
    </>
  );
};
