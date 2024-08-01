import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { DropdownButton } from '../../Dropdown-button';

export default {
  title: 'Basics/ButtonGroup/ThemeAndLayout/Orientation',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Orientation = () => {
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
				<ButtonGroup
					theme="toggle"
					mode={"checkbox"}
					onClick={(_event: any, index: any) => onClickHandle(_event, index)}
					selected={selected}
					orientation="vertical"
					size="mini"
				>
					<Button aria-hidden="true" iconBefore='apps' className="force-square-width-based"></Button>
					<Button aria-hidden="true" iconBefore="pin" className="force-square-width-based"></Button>
					<Button aria-hidden="true" iconBefore="mode_edit" className="force-square-width-based"></Button>
					<DropdownButton
						buttonClassName="force-square-width-based"
						buttonGroupShape="last"
						onItemSelect={(item: any) => console.log('\$\{item\} is selected in the dropdown')}
						popoverPlacement="rightTop"
						iconChevron="keyboard_arrow_right"
						items={[
							{ label: 'Item One', icon: 'create' },
							{ label: 'Item Two', icon: 'search' },
							{ label: 'Item Three', icon: 'home' },
							{ label: 'Item Four', icon: 'create' },
						]}
					>						
					</DropdownButton>
					<Button aria-hidden="true" iconBefore="tune" className="force-square-width-based"></Button>
				</ButtonGroup>
		</div>
	);
};`,
      },
    },
  },
};

export const Orientation = () => {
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
      <ButtonGroup
        theme="toggle"
        mode={'checkbox'}
        onClick={(_event: any, index: any) => onClickHandle(_event, index)}
        selected={selected}
        orientation="vertical"
        size="mini"
      >
        <Button aria-hidden="true" iconBefore="apps" className="force-square-width-based"></Button>
        <Button aria-hidden="true" iconBefore="pin" className="force-square-width-based"></Button>
        <Button aria-hidden="true" iconBefore="mode_edit" className="force-square-width-based"></Button>
        <DropdownButton
          buttonClassName="force-square-width-based"
          buttonGroupShape="last"
          onItemSelect={(item: any) => console.log(`${item} is selected in the dropdown`)}
          popoverPlacement="rightTop"
          iconChevron="keyboard_arrow_right"
          items={[
            { label: 'Item One', icon: 'create' },
            { label: 'Item Two', icon: 'search' },
            { label: 'Item Three', icon: 'home' },
            { label: 'Item Four', icon: 'create' },
          ]}
        ></DropdownButton>
        <Button aria-hidden="true" iconBefore="tune" className="force-square-width-based"></Button>
      </ButtonGroup>
    </div>
  );
};
