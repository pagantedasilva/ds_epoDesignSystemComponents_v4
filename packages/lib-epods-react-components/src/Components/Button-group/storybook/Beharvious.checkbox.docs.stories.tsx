import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';

export default {
  title: 'Basics/ButtonGroup/Beharviours/Checkbox',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Checkbox = () => {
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
		<ButtonGroup
			className="m-s"
			mode='checkbox'
			onClick={(_event: any, index: any) => onClickHandle(_event, index)}
			selected={selected}
		>
			<Button>Button</Button>
			<Button iconBefore="mode_edit">Button</Button>
			<Button iconAfter="mode_edit">Button</Button>
			<Button iconBefore="mode_edit"></Button>
		</ButtonGroup>
	);
};`,
      },
    },
  },
};

export const Checkbox = () => {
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
    <ButtonGroup
      className="m-s"
      mode="checkbox"
      onClick={(_event: any, index: any) => onClickHandle(_event, index)}
      selected={selected}
    >
      <Button>Button</Button>
      <Button iconBefore="mode_edit">Button</Button>
      <Button iconAfter="mode_edit">Button</Button>
      <Button iconBefore="mode_edit"></Button>
    </ButtonGroup>
  );
};
