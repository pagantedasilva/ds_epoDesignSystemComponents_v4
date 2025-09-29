import React from 'react';
import { Button } from '..';

export default {
  title: 'Basics/Button/ThemeAndLayout/Sizes',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Sizes = () => {
  return (
    <>
      <div className="mb-s">
        <Button size="large" className="mr-m mb-m">
          Large
        </Button>
        <Button className="mr-m mb-m">Default</Button>
        <Button className="mr-m mb-m" size="small">
          Compact
        </Button>
      </div>
      <div className="mb-s">
        <Button iconBefore="arrow_forward" size="large" className="mr-m mb-m">
          Large
        </Button>
        <Button iconBefore="arrow_forward" className="mr-m mb-m">
          Default
        </Button>
        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="small">
          Compact
        </Button>
      </div>
      <div className="mb-s">
        <Button iconBefore="arrow_forward" size="large" className="mr-m mb-m" aria-label="Edit" onlyIcon />
        <Button iconBefore="arrow_forward" className="mr-m mb-m" aria-label="Edit" onlyIcon />
        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="medium" aria-label="Edit" onlyIcon />
      </div>
      <div className="mb-s">
        <Button
          iconBefore="arrow_forward"
          size="large"
          className="mr-m mb-m"
          aria-label="Edit"
          onlyIcon
          shape="circular"
        />
        <Button iconBefore="arrow_forward" className="mr-m mb-m" aria-label="Edit" onlyIcon shape="circular" />
        <Button
          iconBefore="arrow_forward"
          className="mr-m mb-m"
          size="small"
          aria-label="Edit"
          onlyIcon
          shape="circular"
        />
      </div>
    </>
  );
};
