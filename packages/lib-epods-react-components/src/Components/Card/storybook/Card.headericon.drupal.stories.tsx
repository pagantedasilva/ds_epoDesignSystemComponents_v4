import React from 'react';

import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Card } from '..';
import { Contributions } from '@epo/epods-svg-icons/lib/Icons/Contributions';

export default {
  title: 'Drupal/Information/Card/HeaderIcon',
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
    <div className="p-m my-0" style={{ height: '200px', width: '500px' }}>
      <Card header="Card header" icon={<Contributions />}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </Card>
    </div>
  );
};
