import React from 'react';

import { Button } from '../../Button';
import { CardFooter } from '../view';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Card, CardProps } from '..';
import { Link } from '../../Link';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';

import { useStyletron } from '../../../Themes';

export default {
  title: 'Information/Card/Variants/Readonly',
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

export const Readonly = () => {
  const no = 6;
  const arr = new Array(no - 1).fill(true, 0, no - 1);
  const [css] = useStyletron();
  return (
    <div
      className="p-s"
      style={{
        height: '300px',
        width: '600px',
      }}
    >
      <Card
        header={'Card title'}
        icon="home"
        headerEllipsis
        hideHeader
        className={css({ backgroundColor: 'var(--epods--color-bg-input-readonly)' })}
      >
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
              This is a link
            </Link>
          </div>
        ))}
      </Card>
    </div>
  );
};
