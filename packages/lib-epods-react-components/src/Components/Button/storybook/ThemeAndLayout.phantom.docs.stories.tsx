import React from 'react';

import { Star } from '@epo/epods-svg-icons/lib/Icons/Star';
import { Primary } from '@storybook/addon-docs';
import { Button } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Basics/Button/ThemeAndLayout/Phantom',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Phantom = () => {
  return (
    <>
      <div className="mb-m">
        <Button theme="tertiary-phantom" startEnhancer={<Star size="medium" />}>
          Favourites
        </Button>
      </div>
      <div className="mb-m">
        <Button theme="tertiary-phantom" iconBefore="search">
          Search
        </Button>
      </div>
      <div className="mb-m">
        <Button className="mr-s" iconBefore="person" theme="tertiary-phantom">
          User
        </Button>
      </div>
    </>
  );
};
