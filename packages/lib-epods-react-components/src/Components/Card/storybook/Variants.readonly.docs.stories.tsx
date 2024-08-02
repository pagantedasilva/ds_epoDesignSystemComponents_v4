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
      source: {
        type: 'code',
        code: `const CustomHeader = (
	<div className="d-flex justify-content-center align-items-center position-relative">
		<MIcon icon="school" size="large" />
		<div style={{ paddingLeft: 32, paddingRight: 8 }}>
			<h2 className="my-xs">Training & Development</h2>
			<small className="text-bold">
				Upskill yourself with our e-learnings
			</small>
		</div>
		<Badge className="ml-l" theme="grey" style={{
			position: 'absolute',
			top: '0',
			right: '0'
		}
		}>
			1
		</Badge>
	</div>
);

export const Example = () => {
	const no = 3;
	const arr = new Array(no - 1).fill(true, 0, no - 1);

	return (
		<div
			className="p-m my-0"
			style={{ height: '300px', width: '500px' }}
		>
			<Card header={CustomHeader} hideSeparator headerBackground="var(--epods--color-bg-heading)">
				<PlaceholderComponent className="mt-0 mb-0" />
			</Card>
		</div>
	);
};`,
      },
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
