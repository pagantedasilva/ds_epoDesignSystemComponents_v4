import React, { useState } from 'react';
import { TooltipDoc as Tooltip } from './TooltipDoc';
import { Link } from '../../Link';
import { TooltipProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Textarea } from '../../Textarea';
import { Tooltip as _Tooltip } from '../';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';

export default {
	title: 'Overlays/Tooltip',
	component: Tooltip,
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
			<Tooltip content="Tooltips display short messages">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</p>
	);
};

export const Left = (args: TooltipProps) => {
	return (
		<div style={{ marginLeft: '25rem' }}>
			<Tooltip content="Tooltips display short messages." placement="left">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</div>
	);
};

export const Right = (args: TooltipProps) => {
	return (
		<div style={{ marginRight: '5rem' }}>
			<Tooltip content="Tooltips display short messages." placement="right">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</div>
	);
};

export const Top = (args: TooltipProps) => {
	return (
		<div style={{ marginTop: '5rem' }}>
			<Tooltip content="Tooltips display short messages." placement="top">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>
		</div>
	);
};

export const Bottom = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages" placement="bottom">
			<span>
				<Link tabIndex={0} href="#" target="_blank">
					Tooltip stateful example in links
				</Link>
			</span>
		</Tooltip>
	);
};

export const TooltipButton = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages" placement="right">
			<span>
				<Button theme="primary">Hover here</Button>
			</span>
		</Tooltip>
	);
};

export const TooltipLink = (args: TooltipProps) => {
	return (
		<Tooltip content="Tooltips display short messages">
			<span>
				<Link tabIndex={0} href="#" target="_blank">
					Link text
				</Link>
			</span>
		</Tooltip>
	);
};

export const TooltipWithAnchor = (args: TooltipProps) => {
	return (
		<Tooltip
			content="Tooltip "
			placement="right"
			anchor={{ Anchor: 'span', anchorProps: { style: { display: 'inline-block' } } }}
		>
			<div style={{ display: 'inline-block' }}>Some text in DIV</div>
		</Tooltip>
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
					content="Tooltops display short messages."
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
				<h4>Ref result</h4>
				<Textarea
					readOnly
					value={'NO AVAILABLE IN STATEFULL COMPONENTS'}
					className={`mb-l ${css({ minHeight: '200px' })}`}
				></Textarea>
				<h4>Override</h4>
				<Textarea
					readOnly
					className={css({ minHeight: '300px' })}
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
			</div>
		</div>
	);
};
