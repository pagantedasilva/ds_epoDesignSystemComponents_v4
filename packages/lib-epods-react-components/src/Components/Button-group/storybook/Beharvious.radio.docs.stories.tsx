import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';

export default {
  title: 'Basics/ButtonGroup/Beharviours/Radio',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Radio = () => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		if (index >= -1) {
			setSelected(index);
		}
	};

	return (
		<ButtonGroup
			className="m-s"
			mode='radio'
			onClick={(_event: any, index: any) => onClickHandle(_event, index)}
			selected={selected}
		>
			<Button>Radio</Button>
			<Button iconBefore="mode_edit">Radio</Button>
			<Button iconAfter="mode_edit">Radio</Button>
			<Button aria-hidden="true" iconBefore="mode_edit"></Button>
			<Button>Radio</Button>
			<Button>Radio</Button>
			<Button disabled>Radio</Button>
			<Button>Radio</Button>
		</ButtonGroup>
	);
};`,
      },
    },
  },
};

export const Radio = () => {
  const [selected, setSelected] = React.useState<any>([0]);

  const onClickHandle = (_event: MouseEvent, index: number) => {
    if (index >= -1) {
      setSelected(index);
    }
  };

  return (
    <ButtonGroup
      className="m-s"
      mode="radio"
      onClick={(_event: any, index: any) => onClickHandle(_event, index)}
      selected={selected}
    >
      <Button>Button</Button>
      <Button iconBefore="mode_edit">Button</Button>
      <Button iconAfter="mode_edit">Button</Button>
      <Button aria-hidden="true" iconBefore="mode_edit"></Button>
    </ButtonGroup>
  );
};
