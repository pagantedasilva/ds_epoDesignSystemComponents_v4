import React from 'react';

import { ButtonGroup, ButtonGropuProps, StatefulButtonGroup } from '../..';
import { Button, ButtonProps, TButton } from '../../../Button';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Spinner } from '../../..//Spinner';
import { StatefulPopover } from '../../../Popover';
import { withTooltip } from '../../../../Utilities/hoc/withTooltip';
import { PlaceholderComponent } from '../../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Button-group/Stateful',
	component: ButtonGroup,
	args: {
		story: "prod" // STORYBOOK :: SEARCH AND REPLACE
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
}`
			},
		},
	},
};


export const Stateful = () => {
	return (
		<div className="p-m pb-xl d-flex">
			<StatefulButtonGroup
				className='pr-s border-right'
				theme="tertiary"
				mode={'radio'}
				initialState={{ selected: 1 }} >
				<TButton tooltip={{
					content: 'TButton component of radiogroup',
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
}


export const Tooltips = () => {
	const [selected, setSelected] = React.useState<any>([1]);

	const onClickHandle = (_event, index) => {
		if (index >= 0) {
			setSelected(index);
		}
	};

	const WithPopover = ({ ...args }: any) => {
		return (
			<StatefulPopover
				content={<PlaceholderComponent />}
				placement='right'
				inverted>
				<Button {...args}></Button>
			</StatefulPopover>
		);
	};

	const TooltipButton = withTooltip(Button);

	return (
		<div className="p-m pb-xl d-flex">
			<ButtonGroup id="id-group" aria-label="ButtonGroup"
				onClick={onClickHandle} selected={selected} theme="tertiary">
				<TButton
					tooltip={{
						content: 'Go to applications',
						placement: 'bottomLeft',
					}}
				>TButton component</TButton>
				<TooltipButton tooltip={{
					content: 'Manager page',
					placement: 'bottomLeft',
				}}>
					Tooltip HOC
				</TooltipButton>
				<WithPopover data-title="Press to open the popover"
					style={{ "--epods--title-tooltip-right": '0px' }}>Popover</WithPopover>
			</ButtonGroup>
		</div>
	);
};
