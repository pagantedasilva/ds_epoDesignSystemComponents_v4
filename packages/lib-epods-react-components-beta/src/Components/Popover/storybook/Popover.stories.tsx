import React from 'react';
import { StatefulPopoverDoc as StatefulPopover, IPropTypes } from './PopoverDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Input } from '../../Input';
import { Popover, PopoverProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { ISmartProps } from '../typesStateless';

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
		//...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Default = (args: IPropTypes) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<StatefulPopover content="Popovers display short messages." {...args}>
				<span>
					<Button theme="tertiary">Popover stateful example</Button>
				</span>
			</StatefulPopover>
		</p>
	);
};

export const Left = (args: IPropTypes) => {
	return (
		<div style={{ width: '100%' }}>
			<p style={{ textAlign: 'center' }}>
				<StatefulPopover content="Popovers display short messages." placement="left" {...args}>
					<span>
						<Button theme="tertiary">Popover stateful example</Button>
					</span>
				</StatefulPopover>
			</p>
		</div>
	);
};

export const Right = (args: IPropTypes) => {
	return (
		<div style={{ width: '100%' }}>
			<p style={{ textAlign: 'center' }}>
				<StatefulPopover content="Popovers display short messages." placement="right" {...args}>
					<span>
						<Button theme="tertiary">Popover stateful example</Button>
					</span>
				</StatefulPopover>
			</p>
		</div>
	);
};

export const Top = (args: IPropTypes) => {
	return (
		<div style={{ marginTop: '50px' }}>
			<p style={{ textAlign: 'center' }}>
				<StatefulPopover content="Popovers display short messages." placement="top" {...args}>
					<span>
						<Button theme="tertiary">Popover stateful example</Button>
					</span>
				</StatefulPopover>
			</p>
		</div>
	);
};

export const Bottom = (args: IPropTypes) => {
	return (
		<p style={{ textAlign: 'center' }}>
			<StatefulPopover content="Popovers display short messages." placement="bottom" {...args}>
				<span>
					<Button theme="tertiary">Popover stateful example</Button>
				</span>
			</StatefulPopover>
		</p>
	);
};

export const PopoverLink = (args: IPropTypes) => {
	return (
		<StatefulPopover content="Popovers display short messages." {...args}>
			<span>
				<Link href="javascript:void(0)">Link text</Link>
			</span>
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
					<div style={{ maxWidth: '350px' }}>
						<p>
							Content render prop is passed a <code>close()</code> callback so it you can manually trigger
							popover close from within
						</p>
						<br />
						<Button onClick={close}>Close</Button>
					</div>
				)}
			>
				<Button theme="tertiary">Stateful popover example</Button>
			</StatefulPopover>
		</p>
	);
};

export const FocusControl = (args: ISmartProps) => {
	const [isOpen, setIsOpen] = React.useState<boolean>(false);
	const myRef = React.useRef(null);
	return (
		<p style={{ width: '400px' }}>
			<Popover
				isOpen={isOpen}
				placement="right"
				onClickOutside={() => setIsOpen(false)}
				onEsc={() => setIsOpen(false)}
				mountNode={myRef.current}
				content={
					<div className="m-s">
						<p>
							Press <kbd>tab</kbd> key
						</p>
						<Input aria-label="first input"></Input>
						<br />
						<Button theme="primary" onClick={() => setIsOpen(false)}>
							Close
						</Button>
					</div>
				}
			>
				<span role="button" tabIndex={0} onKeyPress={() => setIsOpen(true)} onClick={() => setIsOpen(true)}>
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
		</p>
	);
};
