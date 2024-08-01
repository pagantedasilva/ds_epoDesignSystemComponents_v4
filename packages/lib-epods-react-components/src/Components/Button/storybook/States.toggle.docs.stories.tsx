import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { OpenInNew } from '@epo/epods-svg-icons/lib/Icons/OpenInNew';

export default {
  title: 'Basics/Button/States/Toggle',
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
			<Button theme="toggle" className="mr-m mb-m">
				Closed
			</Button>
			<Button theme="toggle" className="mr-m mb-m" isSelected>
				Open
			</Button>
		</>
	);
};`,
      },
    },
  },
};

export const Toggle = () => {
  return (
    <>
      <Button theme="toggle" className="mr-m mb-m">
        Closed
      </Button>
      <Button theme="toggle" className="mr-m mb-m" isSelected>
        Open
      </Button>
    </>
  );
};
