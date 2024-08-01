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
  title: 'Drupal/Information/Card/Expanded2',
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
				<div className="d-flex flex-column h-100">
					<div className="flex-grow-1">
						<PlaceholderComponent className="mt-0 mb-0" />
					</div>
					<CardFooter>
						<Button theme="tertiary">Button</Button>
						<div>
							<Button theme="secondary" className="mr-s">Button</Button>
							<Button theme="primary">Button</Button>
						</div>
					</CardFooter>
				</div>
			</Card>
			<Card header="Card header" expanded className="m-s" contentStyles={{ height: '300px' }}>
				<PlaceholderComponent className="mt-0" />
				<PlaceholderComponent />
				<PlaceholderComponent />
				<PlaceholderComponent />
				<PlaceholderComponent />
				<PlaceholderComponent className="mb-0" />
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
        <div className="d-flex flex-column h-100">
          <div className="flex-grow-1">
            <PlaceholderComponent className="mt-0 mb-0" />
          </div>
          <CardFooter>
            <Button theme="tertiary">Button</Button>
            <div>
              <Button theme="secondary" className="mr-s">
                Button
              </Button>
              <Button theme="primary">Button</Button>
            </div>
          </CardFooter>
        </div>
      </Card>
      <Card header="Card header" expanded className="m-s" contentStyles={{ height: '300px' }}>
        <div className="d-flex flex-column h-100" tabIndex="0" style={{ overflowY: 'auto' }}>
          <PlaceholderComponent className="mt-0" />
          <PlaceholderComponent />
          <PlaceholderComponent />
          <PlaceholderComponent />
          <PlaceholderComponent />
          <PlaceholderComponent className="mb-0" />
        </div>
      </Card>
    </div>
  );
};
