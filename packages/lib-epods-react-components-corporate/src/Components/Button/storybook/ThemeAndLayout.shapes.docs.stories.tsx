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
      <Button shape="pill" className="mr-m mb-m">
        pill
      </Button>
      <Button shape="round" className="mr-m mb-m">
        round
      </Button>
      <Button shape="square" className="mr-m mb-m">
        square
      </Button>
      <Button shape="last" className="mr-m mb-m">
        last
      </Button>
      <Button shape="first" className="mr-m mb-m">
        first
      </Button>
      <br />
      <br />

      <Button className="mr-m mb-m" iconBefore="search" />
      <Button shape="pill" className="mr-m mb-m" iconBefore="search" />
      <Button shape="round" className="mr-m mb-m" iconBefore="search" />
      <Button shape="square" className="mr-m mb-m" iconBefore="search" />
      <Button shape="last" className="mr-m mb-m" iconBefore="search" />
      <Button shape="first" className="mr-m mb-m" iconBefore="search" />
    </>
  );
};
