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
  title: 'Drupal/Information/Card/CustomHeader',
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

export const Example = () => {
  const no = 3;
  const arr = new Array(no - 1).fill(true, 0, no - 1);

  return (
    <div className="p-m my-0" style={{ height: '250px', width: '500px' }}>
      <Card header={CustomHeader} hideSeparator headerBackground="var(--epods--color-bg-heading)">
        <PlaceholderComponent className="mt-0 mb-0" />
      </Card>
    </div>
  );
};
