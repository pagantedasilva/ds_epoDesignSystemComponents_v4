import React from 'react';
import { Button } from '..';

export default {
  title: 'Basics/Button/ThemeAndLayout/Themes',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Themes = () => {
  return (
    <>
      <Button className="mr-m mb-m">Primary</Button>
      <Button className="mr-m mb-m" theme="secondary">
        Secondary
      </Button>
      <Button className="mr-m mb-m" theme="tertiary">
        Tertiary
      </Button>
      <Button className="mr-m mb-m" theme="minimal">
        Minimal
      </Button>
      <div className="p-m" style={{ backgroundColor: '#21252C' }}>
        <Button className="mr-m mb-m" theme="inverted">
          Inverted
        </Button>
        <Button className="mr-m mb-m" theme="minimal-inverted">
          Minimal inverted
        </Button>
      </div>
    </>
  );
};
