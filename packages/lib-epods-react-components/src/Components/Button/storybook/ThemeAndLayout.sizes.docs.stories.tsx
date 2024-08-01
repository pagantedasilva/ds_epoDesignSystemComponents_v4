import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Link } from '../../Link';
import { Star } from '@epo/epods-svg-icons/lib/Icons/Star';

export default {
  title: 'Basics/Button/ThemeAndLayout/Sizes',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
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
		<>
			<div className="mb-s">
				<Button size="large" className="mr-m mb-m">
					Large
				</Button>
				<Button className="mr-m mb-m">
					Default
				</Button>
				<Button className="mr-m mb-m" size="compact">
					Compact
				</Button>
				<Button className="mr-m mb-m" size="mini">
					Mini
				</Button>
			</div>
			<div className="mb-s">
				<Button iconBefore="mode_edit" size="large" className="mr-m mb-m">
					Large
				</Button>
				<Button iconBefore="mode_edit" className="mr-m mb-m">
					Default
				</Button>
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="compact">
					Compact
				</Button>
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="mini">
					Mini
				</Button>
			</div>
			<div className="mb-s">
				<Button iconBefore="mode_edit" size="large" className="mr-m mb-m" aria-label="Edit" />
				<Button iconBefore="mode_edit" className="mr-m mb-m" aria-label="Edit" />
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="compact" aria-label="Edit" />
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="mini" aria-label="Edit" />
			</div>
		</>
	);
};`,
      },
    },
  },
};

export const Sizes = () => {
  return (
    <>
      <div className="mb-s">
        <Button size="large" className="mr-m mb-m">
          Large
        </Button>
        <Button className="mr-m mb-m">Default</Button>
        <Button className="mr-m mb-m" size="compact">
          Compact
        </Button>
        <Button className="mr-m mb-m" size="mini">
          Mini
        </Button>
      </div>
      <div className="mb-s">
        <Button iconBefore="arrow_forward" size="large" className="mr-m mb-m">
          Large
        </Button>
        <Button iconBefore="arrow_forward" className="mr-m mb-m">
          Default
        </Button>
        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="compact">
          Compact
        </Button>
        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="mini">
          Mini
        </Button>
      </div>
      <div className="mb-s">
        <Button iconBefore="arrow_forward" size="large" className="mr-m mb-m" aria-label="Edit" />
        <Button iconBefore="arrow_forward" className="mr-m mb-m" aria-label="Edit" />
        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="compact" aria-label="Edit" />
        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="mini" aria-label="Edit" />
      </div>
    </>
  );
};
