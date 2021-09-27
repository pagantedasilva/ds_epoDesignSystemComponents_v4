import React, { useState } from 'react';
import { StatefulPopoverDoc as StatefulPopover, IPropTypes } from './PopoverDoc';
import { Link } from '../../Link';
import { Input } from '../../Input';
import { ISmartProps } from '../typesStateless';
import { Dropdown } from '../../Dropdown';
import { Value } from '../../Dropdown/types';
import { Textarea } from '../../Textarea';
import { Popover } from '../';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { StatefulPopover as StatefulPopoverBase,
					StatelessPopover as StatelessPopoverBase } from '../base';
import * as meta from "../../../meta-data.json";
import { borderRadius, paddingSize } from "../../../Utilities/utils/Theming";

export default {
	title: 'Overlays/Popover',
	component: StatefulPopover,
	argTypes: {
		placement: { table: { category: 'Theming and layout' } },
		showArrow: { table: { category: 'Theming and layout' } },
		children: { table: { category: 'Content' } },
		content: { table: { category: 'Content' } },
		triggerType: { table: { category: 'Control' } },
		accessibilityType: { table: { category: 'Control' } },
		mountNode: { table: { category: 'Control' } },
		focusLock: { table: { category: 'Control' } },
		autoFocus: { table: { category: 'Control' } },
		returnFocus: { table: { category: 'Control' } },
		dismissOnClickOutside: { table: { category: 'Control' } },
		dismissOnEsc: { table: { category: 'Control' } },
		ignoreBoundary: { table: { category: 'Control' } },
		popperOptions: { table: { category: 'Control' } },
		renderAll: { table: { category: 'Control' } },
		isOpen: { table: { category: 'Control' } },
		initialState: { table: { category: 'Control' } },
		stateReducer: { table: { disable: true } },
		onMouseEnterDelay: { table: { disable: true } },
		onMouseLeaveDelay: { table: { disable: true } },
		animateOutTime: { table: { disable: true } },
		onBlur: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		onClose: { table: { category: 'Events' } },
		onOpen: { table: { category: 'Events' } },
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const StatelessBaseComponent = (args: IPropTypes) => {
	const [isOpen, setIsOpen] = React.useState<boolean>(false);
	const myRef = React.useRef(null);

	return (
		<p style={{ textAlign: 'center' }}>
			<StatelessPopoverBase
				ref={myRef}
				showArrow
				isOpen={isOpen}
				onClick={() => setIsOpen(true)}
				onEsc={() => setIsOpen(false)}
				content="Popovers display short messages.">
				<Button theme="tertiary">Click here to open</Button>
			</StatelessPopoverBase>
		</p>
	);
};

export const StatefulBaseComponent = (args: IPropTypes) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<StatefulPopoverBase content="Popovers display short messages." showArrow>
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopoverBase>
		</p>
	);
};

export const Default = (args: IPropTypes) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<StatefulPopover content="Popovers display short messages.">
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>
		</p>
	);
};

export const Left = (args: IPropTypes) => {
	return (
		<div style={{ width: '100%' }}>
			<p style={{ textAlign: 'center' }}>
				<StatefulPopover content="Popovers display short messages." placement="left">
					<Button theme="tertiary">Popover stateful example</Button>
				</StatefulPopover>
			</p>
		</div>
	);
};

export const Right = (args: IPropTypes) => {
	return (
		<div style={{ width: '100%' }}>
			<p style={{ textAlign: 'center' }}>
				<StatefulPopover content="Popovers display short messages." placement="right">
					<Button theme="tertiary">Popover stateful example</Button>
				</StatefulPopover>
			</p>
		</div>
	);
};

export const Top = (args: IPropTypes) => {
	return (
		<div style={{ marginTop: '5rem' }}>
			<p style={{ textAlign: 'center' }}>
				<StatefulPopover content="Popovers display short messages." placement="top">
					<Button theme="tertiary">Popover stateful example</Button>
				</StatefulPopover>
			</p>
		</div>
	);
};

export const Bottom = (args: IPropTypes) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<StatefulPopover content="Popovers display short messages." placement="bottom">
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>
		</p>
	);
};

export const PopoverLink = (args: IPropTypes) => {
	const myRef = React.createRef();
	return (
		<StatefulPopover content="Popovers display short messages.">
			<Link onClick={() => console.log(myRef.current)} href="javascript:void(0)">
				Link text
			</Link>
		</StatefulPopover>
	);
};

export const CustomPopoverWithClosingButton = (args: IPropTypes) => {
	return (
		<p>
			<StatefulPopover
				placement="right"
				dismissOnEsc={true}
				dismissOnClickOutside={true}
				content={({ close }) => (
					<div style={{ maxWidth: '35rem' }}>
						<p>
							Content render prop is passed a <code>close()</code> callback so it you can manually trigger
							popover close from within
						</p>
						<Button theme="tertiary" onClick={close}>
							Close
						</Button>
					</div>
				)}
			>
				<Button theme="tertiary">Stateful popover example</Button>
			</StatefulPopover>
		</p>
	);
};

export const TooltipDropdown = (args: ISmartProps) => {
	const [isOpen, setIsOpenT] = React.useState<boolean>(false);
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const myRef = React.useRef(null);

	const setIsOpen = (val: boolean, log: string) => {
		console.log('setIsOpen :: ', log, JSON.stringify(val));
		setIsOpenT(val);
	};

	const options = [
		{ label: 'AntiqueWhite', id: '#FAEBD7' },
		{ label: 'Aqua', id: '#00FFFF' },
		{ label: 'Aquamarine', id: '#7FFFD4' },
		{ label: 'Azure', id: '#F0FFFF' },
		{ label: 'Beige', id: '#F5F5DC' },
	];
	return (
		<div style={{ width: '40rem' }}>
			<Popover
				isOpen={isOpen}
				accessibilityType="tooltip"
				ignoreBoundary
				triggerType="hover"
				placement="right"
				content={() => (
					<div className="m-s">
						<p>Bla bla bla</p>
					</div>
				)}
			>
				<div onMouseOver={() => setIsOpen(true, 'onFocus')} onMouseLeave={() => setIsOpen(false, 'onFocus')}>
					<Dropdown
						id="epo-dropdown-97586"
						value={value}
						onChange={params => setValue(params.value)}
						options={options}
						onOpen={() => setIsOpen(false, 'onOpen')}
						onFocus={() => setIsOpen(true, 'onFocus')}
						onClose={() => setIsOpen(true, 'onClose')}
						onBlur={() => setIsOpen(false, 'onBlur')}
					></Dropdown>
				</div>
			</Popover>
			<br />
			<Button theme="tertiary">Close</Button>
		</div>
	);
};

export const FocusControl = (args: ISmartProps) => {
	const [isOpen, setIsOpen] = React.useState<boolean>(false);
	const myRef = React.useRef(null);
	return (
		<div style={{ width: '40rem' }}>
			<Popover
				isOpen={isOpen}
				placement="right"
				onClickOutside={() => setIsOpen(false)}
				onClick={() => setIsOpen(true)}
				onEsc={() => setIsOpen(false)}
				mountNode={myRef.current}
				content={
					<div className="m-s">
						<p>
							Press <kbd>tab</kbd> key
						</p>
						<Input aria-label="first input"></Input>
						<br />
						<Button theme="tertiary" onClick={() => setIsOpen(false)}>
							Close
						</Button>
					</div>
				}
			>
				<span role="button" tabIndex={0} onKeyPress={() => setIsOpen(true)}>
					Popover stateful example
				</span>
			</Popover>
			<br />
			<small ref={myRef} className="brand-blue-color">
				(Mount node for the popover)
			</small>
			<div className="mt-m">
				<Input aria-label="last input" placeholder="This input should focus after the popover's input"></Input>
			</div>
		</div>
	);
};

export const PopoverInWebComponent = (args: ISmartProps) => {
	const [isOpen, setIsOpen] = React.useState<boolean>(false);
	const myRef = React.useRef(null);

	return (
		<p style={{ width: '40rem' }}>
			<Popover
				ref={myRef}
				onClick={() => setIsOpen(!isOpen)}
				onClickOutside={() => setIsOpen(false)}
				isOpen={isOpen}
				placement="bottom"
				content={
					<div
						style={{
							border: 'solid 0.1rem var(--epods--color-grey-200)',
							padding: 'var(--epods--space-inset-m)',
						}}
					>
						<p>Popover Content:</p>
						<Button
							style={{ margin: 'var(--epods--space-inset-m) 0' }}
							onClick={() => {
								setIsOpen(false);
							}}
						>
							Close the popover
						</Button>
						<p>
							<Button
								style={{ padding: 'var(--epods--space-inset-m)' }}
								onMouseEnter={() => alert('Triggered on hover')}
							>
								Triggered on hover
							</Button>
						</p>
					</div>
				}
			>
				<Button>Open the popover</Button>
			</Popover>
		</p>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const myIRef = React.createRef<HTMLInputElement>();
	const [value, setValue] = useState<any>('');
	const [expanded, setExpanded] = useState(false);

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
				<Popover
					ref={myRef}
					isOpen={expanded}
					onClick={() => {
						setExpanded(!expanded);
					}}
					content="Popovers display short messages."
					overrides={{
						Inner: {
							style: {
								backgroundColor: 'white',
								color: '#222',
							},
						},
						Arrow: {
							style: {
								background: 'white',
							},
						},
					}}
				>
					<Button>Open popover</Button>
				</Popover>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<h4>Ref result</h4>
				<Textarea readOnly value={value} className={`mb-l ${css({ minHeight: '20rem' })}`}></Textarea>
				<h4>Override</h4>
				<Textarea
					readOnly
					className={css({ minHeight: '30rem' })}
					value={JSON.stringify(
						{
							Inner: {
								style: {
									background: 'white',
									color: '#222',
								},
							},
							Arrow: {
								style: {
									background: 'white',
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
