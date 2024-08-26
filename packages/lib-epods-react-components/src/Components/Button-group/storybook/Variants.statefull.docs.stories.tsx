import React from 'react';

import { ButtonGroup, ButtonGroupProps, StatefulButtonGroup } from '..';
import { Button, ButtonProps, TButton } from '../../Button';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Spinner } from '../../Spinner';
import { StatefulPopover } from '../../Popover';
import { withTooltip } from '../../../Utilities/hoc/withTooltip';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';
import { FormControl } from '../../Form-control';

export default {
  title: 'Basics/ButtonGroup/Variants/Stateful',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Example = () => {
	return (
		<div className="p-m pb-xl d-flex">
			<StatefulButtonGroup
				className='pr-s border-right'
				theme="tertiary"
				mode={'radio'}
				initialState={{ selected: 1 }} >
				<TButton tooltip={{
					content: 'TButton component',
					placement: 'bottomLeft',
				}}>Label</TButton>
				<Button>Label</Button>
				<Button shape='square'>Label</Button>
			</StatefulButtonGroup>

			<StatefulButtonGroup
				className='pl-s border-left'
				theme="tertiary"
				mode={'checkbox'}
				initialState={{ selected: [0, 1] }} >
				<Button shape='square'>Label</Button>
				<Button>Label</Button>
				<Button>Label</Button>
			</StatefulButtonGroup>
		</div>
	);
}`,
      },
    },
  },
};

export const Stateful = () => {
  return (
    <div className="p-s">
      <FormControl label="Mode 'radio'">
        <StatefulButtonGroup theme="tertiary" mode={'radio'} initialState={{ selected: 1 }}>
          <TButton
            tooltip={{
              content: 'TButton component of radiogroup',
              placement: 'bottomLeft',
            }}
          >
            Label
          </TButton>
          <Button>Label</Button>
          <Button>Label</Button>
        </StatefulButtonGroup>
      </FormControl>
      <FormControl label="Mode 'checkbox'">
        <StatefulButtonGroup theme="tertiary" mode={'checkbox'} initialState={{ selected: [0, 1] }}>
          <Button>Label</Button>
          <Button>Label</Button>
          <Button>Label</Button>
        </StatefulButtonGroup>
      </FormControl>
    </div>
  );
};
