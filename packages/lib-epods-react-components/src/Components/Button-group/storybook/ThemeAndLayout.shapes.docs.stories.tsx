import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';
import { FormControl } from '../../Form-control';

export default {
  title: 'Basics/ButtonGroup/ThemeAndLayout/Shapes',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Shapes = () => {
	const [selected, setSelected] = React.useState<any>([0]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		if (index >= -1) {
			if (!selected.includes(index)) {
				setSelected([...selected, index]);
			} else {
				setSelected(selected.filter(value => value !== index));
			}
		}
	};
	return (
		<div className="p-s">
			<FormControl label="Square:">
				<ButtonGroup
					mode={"checkbox"}
					shape="square"
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button>Button</Button>
					<Button iconBefore="mode_edit">Button</Button>
					<Button iconAfter="mode_edit">Button</Button>
					<Button aria-hidden="true" iconBefore="mode_edit"></Button>
				</ButtonGroup>
			</FormControl>
			<FormControl label="Round:">
				<ButtonGroup
					mode={"checkbox"}
					shape="round"
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button>Button</Button>
					<Button iconBefore="mode_edit">Button</Button>
					<Button iconAfter="mode_edit">Button</Button>
					<Button aria-hidden="true" iconBefore="mode_edit"></Button>
				</ButtonGroup>
			</FormControl>
			<FormControl label="Pill:">
				<ButtonGroup
					mode={"checkbox"}
					shape="pill"
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button aria-hidden="true" iconBefore='apps'></Button>
					<Button aria-hidden="true" iconBefore="pin"></Button>
					<Button aria-hidden="true" iconBefore="mode_edit"></Button>
					<Button aria-hidden="true" iconBefore="tune"></Button>
				</ButtonGroup>
			</FormControl>
			<FormControl label="Individual buttons:">
				<ButtonGroup
					aria-label="edit"
					mode={"checkbox"}
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
				>
					<Button>Button</Button>
					<Button iconBefore="mode_edit" shape="last">Button</Button>
					<Button iconAfter="mode_edit" shape="first">Button</Button>
					<Button aria-hidden="true" iconBefore="mode_edit"></Button>
				</ButtonGroup>
			</FormControl>
		</div>
	);
};`,
      },
    },
  },
};

export const Shapes = () => {
  const [selected, setSelected] = React.useState<any>([0]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    if (index >= -1) {
      if (!selected.includes(index)) {
        setSelected([...selected, index]);
      } else {
        setSelected(selected.filter((value) => value !== index));
      }
    }
  };
  return (
    <div className="p-s">
      <FormControl label="Square:">
        <ButtonGroup
          mode={'checkbox'}
          shape="square"
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button>Button</Button>
          <Button iconBefore="mode_edit">Button</Button>
          <Button iconAfter="mode_edit">Button</Button>
          <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        </ButtonGroup>
      </FormControl>
      <FormControl label="Round:">
        <ButtonGroup
          mode={'checkbox'}
          shape="round"
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button>Button</Button>
          <Button iconBefore="mode_edit">Button</Button>
          <Button iconAfter="mode_edit">Button</Button>
          <Button aria-hidden="true" iconBefore="mode_edit"></Button>
        </ButtonGroup>
      </FormControl>
      <FormControl label="Pill:">
        <ButtonGroup
          mode={'checkbox'}
          shape="pill"
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button aria-hidden="true" iconBefore="apps"></Button>
          <Button aria-hidden="true" iconBefore="pin"></Button>
          <Button aria-hidden="true" iconBefore="mode_edit"></Button>
          <Button aria-hidden="true" iconBefore="tune"></Button>
        </ButtonGroup>
      </FormControl>
      <FormControl label="Individual buttons:">
        <ButtonGroup
          aria-label="edit"
          mode={'checkbox'}
          onClick={(_event: any, index: any) => onClickHandle(_event, index)}
          selected={selected}
        >
          <Button>Button</Button>
          <Button iconBefore="mode_edit">Button</Button>
          <Button iconAfter="mode_edit" shape="last">
            Button
          </Button>
          <Button aria-hidden="true" iconBefore="mode_edit" shape="pill"></Button>
        </ButtonGroup>
      </FormControl>
    </div>
  );
};
