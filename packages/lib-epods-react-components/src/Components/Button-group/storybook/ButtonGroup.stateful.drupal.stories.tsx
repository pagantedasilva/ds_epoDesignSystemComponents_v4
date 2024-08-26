import React from 'react';
import { Button, TButton } from '../../Button';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { StatefulButtonGroup } from '..';

export default {
  title: 'Drupal/Basics/Button-group/Stateful',
  component: StatefulButtonGroup,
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

export const Example = () => {
  return (
    <div className="p-m pb-xl d-flex">
      <StatefulButtonGroup className="pr-s border-right" theme="tertiary" mode={'radio'} initialState={{ selected: 1 }}>
        <TButton
          tooltip={{
            content: 'TButton component of radiogroup',
            placement: 'bottomLeft',
          }}
        >
          Label
        </TButton>
        <Button>Label</Button>
        <Button shape="square">Label</Button>
      </StatefulButtonGroup>

      <StatefulButtonGroup
        className="pl-s border-left"
        theme="tertiary"
        mode={'checkbox'}
        initialState={{ selected: [0, 1] }}
      >
        <Button shape="square">Label</Button>
        <Button>Label</Button>
        <Button>Label</Button>
      </StatefulButtonGroup>
    </div>
  );
};
