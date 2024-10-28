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
  title: 'Information/Card/Patterns/Header',
  component: Card,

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

export const Header = () => {

  const CustomHeader = (
    <div className="d-flex align-items-center position-relative">
      <MIcon icon="school" size="large" />
      <div style={{ paddingLeft: '16px', paddingRight: '8px' }}>
        <h2 className="my-xs">Training & Development</h2>
        <small className="text-bold">Upskill yourself with our e-learnings</small>
      </div>
      <Badge
        className="ml-l"
        theme="grey"
        style={{
          position: 'absolute',
          top: '0',
          right: '0',
        }}
      >
        1
      </Badge>
    </div>
  );

  return (
    <div className="p-m my-0" style={{ height: '250px', width: '500px' }}>
      <Card header={CustomHeader} hideSeparator headerBackground="var(--epods--color-bg-heading)">
        <PlaceholderComponent className="mt-0 mb-0" />
      </Card>
    </div>
  );
};
