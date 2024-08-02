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
  title: 'Drupal/Information/Card/Expanded',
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
        code: `export const Example = () => {
	return (
		<div
			className="p-m my-0 d-flex flex-wrap"
		>
			<Card header="Card header" className="m-s">
				<PlaceholderComponent className="mt-0 mb-0" />
			</Card>
			<Card header="Card header" className="m-s">
				<PlaceholderComponent className="mt-0 mb-0" />
				<CardFooter>
					<Button theme="tertiary">Button</Button>
					<div>
						<Button theme="secondary" className="mr-s">Button</Button>
						<Button theme="primary">Button</Button>
					</div>
				</CardFooter>
			</Card>
		</div>

	);
};`,
      },
    },
  },
};

export const Example = () => {
  return (
    <div className="p-m pb-l my-0 d-flex flex-wrap">
      <Card header="Card header" className="m-s">
        <PlaceholderComponent className="mt-0 mb-0" />
      </Card>
      <Card header="Card header" className="m-s">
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
