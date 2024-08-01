import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';
import { FormControl } from '../../Form-control';

export default {
  title: 'Basics/ButtonGroup/ThemeAndLayout/Themes',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `const clickControl = (selected: number[], index: number, setSelected: any) => {
	if (index >= -1) {
		if (!selected.includes(index)) {
			setSelected([...selected, index]);
		} else {
			setSelected(selected.filter(value => value !== index));
		}
	}
};

export const Themes = () => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(selected, index, setSelected);
	};
	return (
		<>
			<FormControl label="Primary:">
				<ButtonGroup
					id="primary"
					mode={'checkbox'}
					theme="primary"
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button>Button</Button>
					<Button iconBefore="mode_edit">Button</Button>
					<Button iconAfter="mode_edit">Button</Button>
					<Button iconBefore="mode_edit"></Button>
				</ButtonGroup>
			</FormControl>
			<FormControl label="Secondary:">
				<ButtonGroup
					mode={'checkbox'}
					theme="secondary"
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button>Button</Button>
					<Button iconBefore="mode_edit">Button</Button>
					<Button iconAfter="mode_edit">Button</Button>
					<Button iconBefore="mode_edit" aria-label="edit"></Button>
				</ButtonGroup>
			</FormControl>
			<FormControl label="Tertiary:">
				<ButtonGroup
					mode={'checkbox'}
					theme={'tertiary'}
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button>Button</Button>
					<Button iconBefore="mode_edit">Button</Button>
					<Button iconAfter="mode_edit">Button</Button>
					<Button aria-hidden="true" iconBefore="mode_edit"></Button>
				</ButtonGroup>
			</FormControl>
			<FormControl label="Toggle:">
				<ButtonGroup
					mode={'checkbox'}
					theme="toggle"
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button>Button</Button>
					<Button iconBefore="mode_edit">Button</Button>
					<Button iconAfter="mode_edit">Button</Button>
					<Button aria-hidden="true" iconBefore="mode_edit"></Button>
				</ButtonGroup>
			</FormControl>
		</>
	);
};`,
      },
    },
  },
};

const clickControl = (selected: number[], index: number, setSelected: any) => {
  // TODO: check for setSelected type, should not be any
  if (index >= -1) {
    if (!selected.includes(index)) {
      setSelected([...selected, index]);
    } else {
      setSelected(selected.filter((value) => value !== index));
    }
  }
};

export const Themes = () => {
  const [selected, setSelected] = React.useState<any>([4]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    clickControl(selected, index, setSelected);
  };
  return (
    <>
      <FormControl label="Primary:">
        <ButtonGroup
          id="primary"
          mode={'checkbox'}
          theme="primary"
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button>Button</Button>
          <Button iconBefore="mode_edit">Button</Button>
          <Button iconAfter="mode_edit">Button</Button>
          <Button iconBefore="mode_edit"></Button>
        </ButtonGroup>
      </FormControl>
      <FormControl label="Secondary:">
        <ButtonGroup
          mode={'checkbox'}
          theme="secondary"
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button>Button</Button>
          <Button iconBefore="mode_edit">Button</Button>
          <Button iconAfter="mode_edit">Button</Button>
          <Button iconBefore="mode_edit" aria-label="edit"></Button>
        </ButtonGroup>
      </FormControl>
      <FormControl label="Tertiary:">
        <ButtonGroup
          mode={'checkbox'}
          theme={'tertiary'}
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button>Button</Button>
          <Button iconBefore="mode_edit">Button</Button>
          <Button iconAfter="mode_edit">Button</Button>
          <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        </ButtonGroup>
      </FormControl>
      <FormControl label="Toggle:">
        <ButtonGroup
          mode={'checkbox'}
          theme="toggle"
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button>Button</Button>
          <Button iconBefore="mode_edit">Button</Button>
          <Button iconAfter="mode_edit">Button</Button>
          <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        </ButtonGroup>
      </FormControl>
    </>
  );
};
