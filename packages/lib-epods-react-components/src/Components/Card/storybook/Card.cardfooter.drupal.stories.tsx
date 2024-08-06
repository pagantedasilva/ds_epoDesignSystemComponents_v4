import React from 'react';

import { Button } from '../../Button';
import { CardFooter } from '../view';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Card, CardProps } from '..';
import { Link } from '../../Link';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';

export default {
  title: 'Drupal/Information/Card/CardFooter',
  component: Card,

  parameters: {
    epo: 'drupal-playground',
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

export const Example = () => {
  return (
    <div className="p-m my-0" style={{ height: '250px', width: '500px' }}>
      <Card header="Card header">
        <PlaceholderComponent className="mt-0 mb-0" />
        <CardFooter>
          <Button theme="tertiary">Button</Button>
          <div>
            <Button theme="secondary" className="mr-s">
              Button
            </Button>
            <Button theme="primary">Button</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
