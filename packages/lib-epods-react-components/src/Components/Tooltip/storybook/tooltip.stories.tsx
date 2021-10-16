import React, { useState } from 'react';
import { StatefulTooltip } from './TooltipDoc';
import { Link } from '../../Link';
import { TooltipProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { StatelessTooltip } from '../../Tooltip';

import { Textarea } from '../../Textarea';
import { Tooltip as _Tooltip } from '../';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Overlays/Tooltip',
	component: StatefulTooltip,
	argsType: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Default = (args: TooltipProps) => {
	return (
		<p>
			<StatefulTooltip content="Tooltips display short messages">
				<Link tabIndex={0} href="#" target="_blank">
					Tooltip stateful example in links
				</Link>
			</StatefulTooltip>
		</p>
	);
};

export const Left = (args: TooltipProps) => {
	return (
		<div style={{ marginLeft: '25rem' }}>
			<StatefulTooltip content="Tooltips display short messages." placement="left">
				<Link tabIndex={0} href="#" target="_blank">
					Tooltip stateful example in links
				</Link>
			</StatefulTooltip>
		</div>
	);
};

export const Right = (args: TooltipProps) => {
	return (
		<div style={{ marginRight: '5rem' }}>
			<StatefulTooltip content="Tooltips display short messages." placement="right">
				<Link tabIndex={0} href="#" target="_blank">
					Tooltip stateful example in links
				</Link>
			</StatefulTooltip>
		</div>
	);
};

export const Top = (args: TooltipProps) => {
	return (
		<div style={{ marginTop: '5rem' }}>
			<StatefulTooltip content="Tooltips display short messages." placement="top">
				<Link tabIndex={0} href="#" target="_blank">
					Tooltip stateful example in links
				</Link>
			</StatefulTooltip>
		</div>
	);
};

export const Bottom = (args: TooltipProps) => {
	return (
		<StatefulTooltip content="Tooltips display short messages" placement="bottom">
			<Link tabIndex={0} href="#" target="_blank">
				Tooltip stateful example in links
			</Link>
		</StatefulTooltip>
	);
};

export const TooltipButton = (args: TooltipProps) => {
	return (
		<StatefulTooltip content="Tooltips display short messages" placement="right">
			<Button theme="primary">Hover here</Button>
		</StatefulTooltip>
	);
};

export const TooltipLink = (args: TooltipProps) => {
	return (
		<StatefulTooltip content="Download invoice">
			<Link tabIndex={0} href="#" target="_blank">
				Open
			</Link>
		</StatefulTooltip>
	);
};

export const TooltipWithAnchor = (args: TooltipProps) => {
	return (
		<StatefulTooltip
			content="Tooltip "
			placement="right"
			anchor={{ Anchor: 'span', anchorProps: { style: { display: 'inline-block' } } }}
		>
			<div style={{ display: 'inline-block' }}>Some text in DIV</div>
		</StatefulTooltip>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const myIRef = React.createRef<HTMLInputElement>();
	const [value, setValue] = useState<any>('');

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	const text = 'User communication coming from the system or from another user, i.e., inbox message';

	return (
		<div>
			<div
				style={{
					padding: '1.6rem',
					width: '50rem',
				}}
			>
				<_Tooltip
					ref={myRef}
					content="Tooltips display short messages."
					placement="left"
					overrides={{
						Inner: {
							style: {
								backgroundColor: 'purple',
							},
						},
						Arrow: {
							style: {
								backgroundColor: 'purple',
							},
						},
					}}
				>
					<Button>Open tooltip</Button>
				</_Tooltip>
			</div>
			<div className="m-xl p-l border rounded">
				<Button className="mb-l" disabled>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={'NO AVAILABLE IN STATEFULL COMPONENTS'}
						className={`mb-l ${css({ minHeight: '20rem' })}`}
					></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '30rem' })}
						value={JSON.stringify(
							{
								Inner: {
									style: {
										backgroundColor: 'purple',
									},
								},
								Arrow: {
									style: {
										backgroundColor: 'purple',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};

export const TooltipDisabledButton = (args: TooltipProps) => {
	const [isOpen, setOpen] = React.useState(false);

	return (
		<span onMouseLeave={() => setOpen(isOpen => !isOpen)} onMouseEnter={() => setOpen(isOpen => !isOpen)}>
			<StatelessTooltip content="Tooltips display short messages" isOpen={isOpen} placement="right">
				<Button theme="primary" style={{ pointerEvents: 'none' }} disabled>
					Hover here
				</Button>
			</StatelessTooltip>
		</span>
	);
};
