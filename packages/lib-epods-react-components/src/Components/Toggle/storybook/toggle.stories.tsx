import React from 'react';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { Toggle as _Toggle } from '../';
import { Toggle, IPropTypes } from './ToggleDoc';
import { FormControl } from '../../Form-control';

export default {
	title: 'Form/Toggle',
	component: Toggle,
	argTypes: {
		checked: { table: { category: 'Status' } },
		disabled: { table: { category: 'Status' } },
		error: { table: { category: 'Status' } },
		children: { table: { category: 'Content' } },
		labelPlacement: { table: { category: 'Content' } },
		autoFocus: { table: { category: 'Control' } },
		required: { table: { category: 'Control' } },
		onBlur: { table: { category: 'Events' } },
		onChange: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		onMouseDown: { table: { category: 'Events' } },
		onMouseUp: { table: { category: 'Events' } },
		onMouseEnter: { table: { category: 'Events' } },
		onMouseLeave: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
		inputRef: { table: { category: 'Input item properties' } },
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Default = (onChange, checked, args: IPropTypes) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<>
			<div>
				<Toggle checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)}>
					Toggle label
				</Toggle>
			</div>
			<div>
				<Toggle checked={!isChecked} onChange={(e: any) => setChecked(e.target.checked)}>
					Toggle label
				</Toggle>
			</div>
		</>
	);
};

export const Error = ({ error = true, ...args }: any) => {
	return (
		<>
			<div>
				<Toggle error>Toggle label</Toggle>
			</div>
			<div>
				<Toggle error checked>
					Toggle label
				</Toggle>
			</div>
		</>
	);
};

export const Disabled = (args: IPropTypes) => {
	return (
		<>
			<div>
				<Toggle disabled>Toggle large label</Toggle>
			</div>
			<div>
				<Toggle checked disabled>
					Toggle label
				</Toggle>
			</div>
		</>
	);
};

export const InnerLabels = (onChange, checked, args: IPropTypes) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<_Toggle
			checked={isChecked}
			onChange={(e: any) => setChecked(e.target.checked)}
			innerLabels={['On', 'Off']}
			overrides={{
				Toggle: { props: { id: 'toggle-trigger' } },
			}}
		>
			Toggle label
		</_Toggle>
	);
};

export const HiddenLabel = (onChange, checked, args: IPropTypes) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<Toggle checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)}>
			<span className="sr-only">Toggle label</span>
		</Toggle>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const myIRef = React.createRef<HTMLInputElement>();
	const [value, setValue] = React.useState<any>('');
	const [isChecked, setChecked] = React.useState(false);

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	const text = 'User communication coming from the system or from another user, i.e., inbox message';

	return (
		<div>
			<div
				style={{
					padding: '16px',
					width: '500px',
				}}
			>
				<_Toggle
					ref={myRef}
					checked={isChecked}
					onChange={(e: any) => setChecked(e.target.checked)}
					overrides={{
						Toggle: {
							style: {
								borderTopLeftRadius: '3px',
								borderTopRightRadius: '3px',
								borderBottomLeftRadius: '3px',
								borderBottomRightRadius: '3px',
							},
						},
						ToggleTrack: {
							style: {
								borderTopLeftRadius: '4px',
								borderTopRightRadius: '4px',
								borderBottomLeftRadius: '4px',
								borderBottomRightRadius: '4px',
							},
						},
					}}
				>
					Toggle label
				</_Toggle>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n ' + JSON.stringify(myRef, f, 4));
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
						value={`{
	Toggle: {
		style: {
			borderTopLeftRadius: '3px',
			borderTopRightRadius: '3px',
			borderBottomLeftRadius: '3px',
			borderBottomRightRadius: '3px',
		},
	},
	ToggleTrack: {
		style: {
			borderTopLeftRadius: '4px',
			borderTopRightRadius: '4px',
			borderBottomLeftRadius: '4px',
			borderBottomRightRadius: '4px',
		},
	},
}`}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
