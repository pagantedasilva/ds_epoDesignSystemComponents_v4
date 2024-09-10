import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { Badge } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';

export default {
  title: 'Information/Badge/Patterns/Indicator',
  component: Badge,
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

export const Indicator = () => {
  return (
    <div className="p-m">
      <div className={`position-relative`}>
        <Button
          iconBefore="search"
          endEnhancer={
            <Badge className={`position-absolute mt-n-m2 mr-n-l`} size="mini" theme="red">
              10
            </Badge>
          }
        ></Button>
      </div>
    </div>
  );
};
