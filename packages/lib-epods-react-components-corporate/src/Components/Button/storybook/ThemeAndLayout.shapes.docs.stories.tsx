import React from 'react';
import { Button } from '..';

export default {
  title: 'Basics/Button/ThemeAndLayout/Shapes',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Shapes = () => {
  return (
    <>
      <Button className="mr-m mb-m">default</Button>
      <Button shape="circular" className="mr-m mb-m">
        pill
      </Button>
      <Button shape="rounded" className="mr-m mb-m">
        round
      </Button>
      <br />
      <br />

      <Button className="mr-m mb-m" iconBefore="search" onlyIcon />
      <Button shape="circular" className="mr-m mb-m" iconBefore="search" onlyIcon />
      <Button shape="rounded" className="mr-m mb-m" iconBefore="search" onlyIcon />
    </>
  );
};
