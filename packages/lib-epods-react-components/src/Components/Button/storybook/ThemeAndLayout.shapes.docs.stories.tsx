import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Link } from '../../Link';
import { Star } from '@epo/epods-svg-icons/lib/Icons/Star';

export default {
  title: 'Basics/Button/ThemeAndLayout/Shapes',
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
			<Button className="mr-m mb-m">default</Button>
			<Button shape="pill" className="mr-m mb-m">
				pill
			</Button>
			<Button shape="round" className="mr-m mb-m">
				round
			</Button>
			<Button shape="square" className="mr-m mb-m">
				square
			</Button>
			<Button shape="last" className="mr-m mb-m">
				last
			</Button>
			<Button shape="first" className="mr-m mb-m">
				first
			</Button>
		</>
	);
};`,
      },
    },
  },
};

export const Shapes = () => {
  return (
    <>
      <Button className="mr-m mb-m">default</Button>
      <Button shape="pill" className="mr-m mb-m">
        pill
      </Button>
      <Button shape="round" className="mr-m mb-m">
        round
      </Button>
      <Button shape="square" className="mr-m mb-m">
        square
      </Button>
      <Button shape="last" className="mr-m mb-m">
        last
      </Button>
      <Button shape="first" className="mr-m mb-m">
        first
      </Button>
      <br />
      <br />

      <Button className="mr-m mb-m" iconBefore="search" />
      <Button shape="pill" className="mr-m mb-m" iconBefore="search" />
      <Button shape="round" className="mr-m mb-m" iconBefore="search" />
      <Button shape="square" className="mr-m mb-m" iconBefore="search" />
      <Button shape="last" className="mr-m mb-m" iconBefore="search" />
      <Button shape="first" className="mr-m mb-m" iconBefore="search" />
    </>
  );
};
