import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Link } from '../../Link';
import { Star } from '../../../Icons/Star';

export default {
  title: 'Basics/Button/ThemeAndLayout/Themes',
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
			<Button className="mr-m mb-m">Primary</Button>
			<Button className="mr-m mb-m" theme="secondary">
				Secondary
			</Button>
			<Button className="mr-m mb-m" theme="tertiary">
				Tertiary
			</Button>
			<Button className="mr-m mb-m" theme="tertiary-phantom">
				Tertiary phantom
			</Button>
			<Button className="mr-m mb-m" theme="toggle">
				Toggle
			</Button>
			<Button className="mr-m mb-m" theme="toggle-phantom">
				Toggle phantom
			</Button>
			<Button className="mr-m mb-m" theme="minimal">
				Minimal
			</Button>
		</>
	);
};`,
      },
    },
  },
};

export const Themes = () => {
  return (
    <>
      <Button className="mr-m mb-m">Primary</Button>
      <Button className="mr-m mb-m" theme="secondary">
        Secondary
      </Button>
      <Button className="mr-m mb-m" theme="tertiary">
        Tertiary
      </Button>
      <Button className="mr-m mb-m" theme="tertiary-phantom">
        Tertiary phantom
      </Button>
      <Button className="mr-m mb-m" theme="toggle">
        Toggle
      </Button>
      <Button className="mr-m mb-m" theme="toggle-phantom">
        Toggle phantom
      </Button>
      <Button className="mr-m mb-m" theme="minimal">
        Minimal
      </Button>
      <div className="p-m" style={{ backgroundColor: '#21252C' }}>
        <Button className="mr-m mb-m" theme="inverted">
          Inverted
        </Button>
        <Button className="mr-m mb-m" theme="minimal-inverted">
          Minimal inverted
        </Button>
      </div>
    </>
  );
};
