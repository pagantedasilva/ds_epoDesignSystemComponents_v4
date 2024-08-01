import React from 'react';

import { Button } from '../../Button';
import { CardFooter } from '../view';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Card, CardProps } from '..';
import { Link } from '../../Link';
import { MIcon } from '../../Icon';
import { Contributions } from '../../../Icons/Contributions';

export default {
  title: 'Information/Card/ThemeAndLayout/Icon',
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
        code: `export const Example = () => {
	return (
		<div
			className="p-m my-0"
			style={{ height: '300px', width: '500px' }}
		>
			<Card header="Card header" icon={<Contributions />}>
				<PlaceholderComponent className="mt-0 mb-0" />
			</Card>
		</div>
	);
};`,
      },
    },
  },
};

export const Icon = () => {
  return (
    <div className="p-m my-0" style={{ height: '200px', width: '500px' }}>
      <Card header="Card header" icon={<Contributions />}>
        <PlaceholderComponent className="mt-0 mb-0" />
      </Card>
    </div>
  );
};
