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
  title: 'Information/Card/Variants/No Separator',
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

export const NoSeparator = () => {
  const no = 3;
  const arr = new Array(no - 1).fill(true, 0, no - 1);

  return (
    <div
      className="p-s"
      style={{
        height: '300px',
        width: '600px',
      }}
    >
      <Card header={'Card title'} hideSeparator>
        {arr.map((_, index) => (
          <div className="mb-xs" key={index}>
            <Link
              style={{
                lineHeight: 'var(--epods--line-height-link)',
                fontSize: 'var(--epods--font-size-link)',
                fontWeight: 400,
                marginBottom: 'var(--epods--space-inset-s)',
              }}
            >
              This is a body link
            </Link>
          </div>
        ))}
      </Card>
    </div>
  );
};
