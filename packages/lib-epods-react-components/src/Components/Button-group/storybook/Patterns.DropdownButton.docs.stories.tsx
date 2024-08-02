import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { DropdownButton } from '../../Dropdown-button';

export default {
  title: 'Basics/ButtonGroup/Patterns/Dropdown',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Dropdown = () => {
	const [selected, setSelected] = React.useState<any>([]);
	const [css]: any = useStyletron();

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
		<>
			<ButtonGroup
				className="m-s"
				mode='checkbox'
				onClick={(_event: any, index: any) => onClickHandle(_event, index)}
				selected={selected}
			>
				<Button>Button</Button>
				<Button>Button</Button>
				<DropdownButton
					className={css({ marginLeft: '1px' })}
					buttongroupShape="last"
					onItemSelect={(item: any) => console.log("$\{item\} is selected")}
					items={[
						{ label: 'Item One', icon: 'create' },
						{ label: 'Item Two', icon: 'search' },
						{ label: 'Item Three', icon: 'home' },
						{ label: 'Item Four', icon: 'create' },
					]}
				>
					Select
				</DropdownButton>
			</ButtonGroup>
		</>
	);
};`,
      },
    },
  },
};

export const Dropdown = () => {
  const [selected, setSelected] = React.useState<any>([]);
  const [css]: any = useStyletron();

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
    <>
      <ButtonGroup
        className="m-s"
        mode="checkbox"
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
      >
        <Button>Button</Button>
        <Button>Button</Button>
        <DropdownButton
          className={css({ marginLeft: '1px' })}
          buttongroupShape="last"
          onItemSelect={(item: any) => console.log(`${item} is selected`)}
          items={[
            { label: 'Item One', icon: 'create' },
            { label: 'Item Two', icon: 'search' },
            { label: 'Item Three', icon: 'home' },
            { label: 'Item Four', icon: 'create' },
          ]}
        >
          Select
        </DropdownButton>
      </ButtonGroup>
    </>
  );
};
