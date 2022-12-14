import React, { useState } from 'react';
import { StatefulPopover, StatefulPopoverProps, PopoverProps, Popover } from '../'
import { Link } from '../../Link';
import { Input } from '../../Input';
import { ISmartProps } from '../typesStateless';
import { Dropdown } from '../../Dropdown';
import { Value } from '../../Dropdown/types';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { StatefulPopover as BaseStatefulPopover, Popover as BaseStatelessPopover } from '../base';

export default {
	title: 'Overlays/Popover',
	component: StatefulPopover,
	argTypes: {
		placement: { table: { category: 'Theming and layout' } },
		children: { table: { category: 'Content' } },
		content: { table: { category: 'Content' } },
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

export const Default = (args: StatefulPopoverProps) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<StatefulPopover content="Popovers display short messages.">
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>
		</p>
	);
};

export const Left = (args: StatefulPopoverProps) => {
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

export const Right = (args: StatefulPopoverProps) => {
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

export const Top = (args: StatefulPopoverProps) => {
	return (
		<div style={{ marginTop: '50px' }}>
			<p style={{ textAlign: 'center' }}>
				<StatefulPopover content="Popovers display short messages." placement="top">
					<Button theme="tertiary">Popover stateful example</Button>
				</StatefulPopover>
			</p>
		</div>
	);
};

export const Bottom = (args: StatefulPopoverProps) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<StatefulPopover content="Popovers display short messages." placement="bottom">
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>
		</p>
	);
};

export const PopoverLink = (args: StatefulPopoverProps) => {
	const myRef = React.createRef();
	return (
		<StatefulPopover content="Popovers display short messages.">
			<Link onClick={() => console.log(myRef.current)} href="javascript:void(0)">
				Link text
			</Link>
		</StatefulPopover>
	);
};

export const CustomPopoverWithClosingButton = (args: StatefulPopoverProps) => {
	const [triggerType, setTriggerType] = React.useState<"click"|"hover">("click");

	return (
		<p>
			<StatefulPopover
				triggerType={triggerType}
				placement="right"
				dismissOnEsc={true}
				dismissOnClickOutside={true}
				content={({ close }) => (
					<div style={{ maxWidth: '350px' }}>
						<p>
							Content render prop is passed a <code>close()</code> callback so it you can manually trigger
							popover close from within
						</p>
						<Button theme="tertiary" onClick={close}>
							Close
						</Button>
						<Button theme="tertiary" onClick={() => setTriggerType("hover")}>Change the triggertype</Button>
					</div>
				)}>
				<Button theme="tertiary">Stateful popover example</Button>
			</StatefulPopover>
		</p>
	);
};

export const TooltipDropdown = (args: PopoverProps) => {
	const [isOpen, setIsOpenT] = React.useState<boolean>(false);
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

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
		<div style={{ width: '400px' }}>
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
	const myRef = React.useRef(null);
	return (
		<div style={{ width: '400px' }}>
			<StatefulPopover
				placement="right"
				mountNode={myRef.current}
				focusLock
				content={({ close }) => (
					<div className="m-s">
						<p>
							Press <kbd>tab</kbd> key
						</p>
						<Input aria-label="first input"></Input>
						<br />
						<Button theme="tertiary" onClick={close}>
							Close
						</Button>
					</div>
				)}
			>
				<span role="button" tabIndex={0} onKeyPress={(e: any) => e.target.click()}>
					Popover stateful example
				</span>
			</StatefulPopover>
			<br />
			<small ref={myRef} className="">
				(Mount node for the popover)
			</small>
			<div className="mt-m">
				<Input aria-label="last input" placeholder="This input should focus after the popover's input"></Input>
			</div>
		</div>
	);
};

export const Sizes = (args: ISmartProps) => {
	const myRef = React.useRef(null);
	return (
		<div style={{ width: '400px' }}>
			<StatefulPopover
				placement="right"
				mountNode={myRef.current}
				focusLock
				content={({ close }) => (
					<div>
						<p>
							Press <kbd>tab</kbd> key
						</p>
						<Input aria-label="first input"></Input>
						<br />
						<Button theme="tertiary" onClick={close}>
							Close
						</Button>
					</div>
				)}
				size="mini"
			>
				<span role="button" tabIndex={0} onKeyPress={(e: any) => e.target.click()}>
					Popover with mini size
				</span>
			</StatefulPopover>
		</div>
	);
};

export const StatefulPopoverAlternativeInMicrofrontend = (args: PopoverProps) => {
	const [inputValue, setInputValue] = React.useState('Default');
	const [isOpen, setIsOpen] = React.useState(false);

	return (
		<div style={{ width: '400px' }}>
			<Popover
				onClick={() => {
					setIsOpen(!isOpen);
				}}
				onClickOutside={() => {
					setIsOpen(false);
				}}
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
						<FormControl
							caption={<span className="text-white">Optional help text</span>}
							label={<span className="text-white">Input example (optional)</span>}
							className="text-white"
						>
							<Input
								tabIndex={0}
								name="name"
								id="id-input"
								data-test="test"
								value={inputValue}
								aria-label="Real label"
								onChange={e => {
									setInputValue(e.target.value);
								}}
								className="w-auto"
							/>
						</FormControl>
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
				<Button>Open</Button>
			</Popover>
		</div>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = useState<any>('');
	const [expanded, setExpanded] = useState(false);

	const [css] = useStyletron();

	const f = function (k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					padding: '16px',
					width: '500px',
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
								backgroundColor: 'white',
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
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '200px' })}`}
					></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '300px' })}
						value={JSON.stringify(
							{
								Inner: {
									style: {
										backgroundColor: 'white',
										color: '#222',
									},
								},
								Arrow: {
									style: {
										backgroundColor: 'white',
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

export const StatelessBaseComponent = (args: StatefulPopoverProps) => {
	const [isOpen, setIsOpen] = React.useState<boolean>(false);
	const myRef = React.useRef(null);

	return (
		<p style={{ textAlign: 'center' }}>
			<BaseStatelessPopover
				ref={myRef}
				showArrow
				isOpen={isOpen}
				onClick={() => setIsOpen(true)}
				onEsc={() => setIsOpen(false)}
				content="Popovers display short messages."
			>
				<Button theme="tertiary">Click here to open</Button>
			</BaseStatelessPopover>
		</p>
	);
};

export const StatefulBaseComponent = (args: StatefulPopoverProps) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<BaseStatefulPopover content="Popovers display short messages." showArrow>
				<Button theme="tertiary">Popover stateful example</Button>
			</BaseStatefulPopover>
		</p>
	);
};
