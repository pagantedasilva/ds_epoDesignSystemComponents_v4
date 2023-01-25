import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { DropdownButton } from '../../Dropdown-button';

export default {
	title: 'Basics/ButtonGroup/ThemeAndLayout/Orientation',
	component: ButtonGroup,
	args: {
		story: "prod" // STORYBOOK :: SEARCH AND REPLACE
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
};`
			},
		},
	},
};


export const Orientation = () => {
	const [selected, setSelected] = React.useState<any>([0]);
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
						buttongroupShape="last"
						onItemSelect={(item: any) => console.log('selected item', item)}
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
};