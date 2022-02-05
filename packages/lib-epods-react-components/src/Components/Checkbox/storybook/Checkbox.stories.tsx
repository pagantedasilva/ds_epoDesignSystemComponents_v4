import React, { useState } from 'react';
import { Checkbox, IPropTypes } from './CheckboxDoc';
import { useStyletron } from '../../../Themes';
import { FormControl, FormControlFieldset } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { Checkbox as _Checkbox } from '../';
import { Tooltip } from '../../Tooltip';

export default {
	title: 'Form/Checkbox',
	component: Checkbox,
	argTypes: {
		checked: { table: { category: 'Status' } },
		disabled: { table: { category: 'Status' } },
		size: {
			table: { category: 'Theme and layout' },
			control: { type: 'radio' },
			options: ['mini', 'compact', 'default', 'large'],
		},
		error: { table: { category: 'Status' } },
		isIndeterminate: { table: { category: 'Status' } },
		checkmarkIcon: { table: { category: 'Theming and layout' } },
		checkmarkIconActive: { table: { category: 'Theming and layout' } },
		labelPlacement: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		description: { table: { category: 'Content' } },
		autoFocus: { table: { category: 'Content' } },
		onBlur: { table: { category: 'Events' }, }, // action: 'onBlur' }, // TODO: add actions in a separate stories file
		onChange: { table: { category: 'Events' }, }, // action: 'onChange' },
		onFocus: { table: { category: 'Events' }, }, // action: 'onFocus' },
		onMouseDown: { table: { category: 'Events' } },
		onMouseUp: { table: { category: 'Events' } },
		onMouseEnter: { table: { category: 'Events' } },
		onMouseLeave: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
		required: { table: { category: 'BaseWeb input attributes' } },
		title: { table: { category: 'BaseWeb input attributes' } },
		inputRef: { table: { category: 'BaseWeb input attributes' } },
	},
	parameters: {
		docs: {
			source: {
				// TODO: need to make a decission abou this
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ onChange, children, description, ...rest }: IPropTypes) => {
	const [value, setValue] = useState(false);
	return (
		<>
			<Checkbox
				aria-label="Checkbox label"
				data-attr="custom attr"
				className="test-class"
				id="test-id"
				name="test-name"
				description={description || 'Optional text'}
				checked={true || value}
				onChange={(e: any) => {
					setValue(e.target.checked);
					onChange && onChange(e);
				}}
				{...rest}
			>
				{children || 'Checkbox label'}
			</Checkbox>
		</>
	);
};
export const VerticalLayout = (args: IPropTypes) => {
	const [valueFirst, setValueFirst] = useState(false);
	const [valueSecond, setValueSecond] = useState(true);
	const [valueThird, setValueThird] = useState(false);
	return (
		<div style={{ display: 'flex', width: '100%' }}>
			<div style={{ width: '32%' }}>
				<FormControlFieldset label="Default:">
					<>
						<div style={{ width: '100%' }}>
							<Checkbox
								aria-label="Checkbox label"
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div style={{ width: '100%' }}>
							<Checkbox
								aria-label="Checkbox label"
								className="mt-xs"
								checked={valueSecond}
								onChange={(e: any) => setValueSecond(e.target.checked)}
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div style={{ width: '100%' }}>
							<Checkbox
								className="mt-xs"
								aria-label="Checkbox label"
								description={args.description || 'Checkbox label'}
								isIndeterminate
								checked={valueThird}
								onChange={(e: any) => setValueThird(e.target.checked)}
							>
								{args.children || 'Short label'}
							</Checkbox>
						</div>
					</>
				</FormControlFieldset>
			</div>
			<div style={{ width: '32%' }}>
				<FormControlFieldset label="Error:">
					<>
						<div style={{ width: '100%' }}>
							<Checkbox
								error
								aria-label="Checkbox label"
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
								description={args.description || 'Optional text'}
							>
								{args.children || 'Checkboxlabel'}
							</Checkbox>
						</div>
						<div style={{ width: '100%' }}>
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								checked={valueSecond}
								onChange={(e: any) => setValueSecond(e.target.checked)}
								error
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div style={{ width: '100%' }}>
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Checkbox label'}
								isIndeterminate
								error
								checked={valueThird}
								onChange={(e: any) => setValueThird(e.target.checked)}
							>
								{args.children || 'Short label'}
							</Checkbox>
						</div>
					</>
				</FormControlFieldset>
			</div>
			<div style={{ width: '32%' }}>
				<FormControlFieldset label="Disabled:">
					<>
						<div style={{ width: '100%' }}>
							<Checkbox
								disabled
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								checked={valueFirst}
								onChange={(e: any) => setValueFirst(e.target.checked)}
							>
								{args.children || 'Checkboxlabel'}
							</Checkbox>
						</div>
						<div style={{ width: '100%' }}>
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								disabled
								checked={valueSecond}
								onChange={(e: any) => setValueSecond(e.target.checked)}
							>
								{args.children || 'Checkbox label'}
							</Checkbox>
						</div>
						<div style={{ width: '100%' }}>
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Checkbox label'}
								isIndeterminate
								disabled
								checked={valueThird}
								onChange={(e: any) => setValueThird(e.target.checked)}
							>
								{args.children || 'Short label'}
							</Checkbox>
						</div>
					</>
				</FormControlFieldset>
			</div>
		</div>
	);
};

export const HorizontalLayout = (args: IPropTypes) => {
	const [valueFirst, setValueFirst] = useState(false);
	const [valueSecond, setValueSecond] = useState(true);
	const [valueThird, setValueThird] = useState(false);
	return (
		<>
			<FormControl label="Default:">
				<div style={{ display: 'flex', width: '100%' }}>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							checked={valueFirst}
							onChange={(e: any) => setValueFirst(e.target.checked)}
						>
							{args.children || 'Checkboxlabel'}
						</Checkbox>
					</div>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							checked={valueSecond}
							onChange={(e: any) => setValueSecond(e.target.checked)}
						>
							{args.children || 'Checkbox label'}
						</Checkbox>
					</div>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Checkbox label'}
							isIndeterminate
							checked={valueThird}
							onChange={(e: any) => setValueThird(e.target.checked)}
						>
							{args.children || 'Short label'}
						</Checkbox>
					</div>
				</div>
			</FormControl>
			<FormControl label="Error:">
				<div style={{ display: 'flex', width: '100%' }}>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							error
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							checked={valueFirst}
							onChange={(e: any) => setValueFirst(e.target.checked)}
						>
							{args.children || 'Checkboxlabel'}
						</Checkbox>
					</div>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							checked={valueSecond}
							onChange={(e: any) => setValueSecond(e.target.checked)}
							error
						>
							{args.children || 'Checkbox label'}
						</Checkbox>
					</div>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Checkbox label'}
							isIndeterminate
							error
							checked={valueThird}
							onChange={(e: any) => setValueThird(e.target.checked)}
						>
							{args.children || 'Short label'}
						</Checkbox>
					</div>
				</div>
			</FormControl>
			<FormControl label="Disabled:">
				<div style={{ display: 'flex', width: '100%' }}>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							disabled
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							checked={valueFirst}
							onChange={(e: any) => setValueFirst(e.target.checked)}
						>
							{args.children || 'Checkboxlabel'}
						</Checkbox>
					</div>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							checked={valueSecond}
							onChange={(e: any) => setValueSecond(e.target.checked)}
							disabled
						>
							{args.children || 'Checkbox label'}
						</Checkbox>
					</div>
					<div style={{ marginRight: '16px' }}>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Checkbox label'}
							isIndeterminate
							disabled
							checked={valueThird}
							onChange={(e: any) => setValueThird(e.target.checked)}
						>
							{args.children || 'Short label'}
						</Checkbox>
					</div>
				</div>
			</FormControl>
		</>
	);
};

export const CustomWithIcons = (args: IPropTypes) => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);
	return (
		<div style={{ width: '25px' }}>
			<div>
				<Tooltip content="Favourite" placement="right">
					<div>
						<Checkbox
							aria-label="Favourite"
							checked={checkA}
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckA(target.checked);
							}}
							checkmarkIcon="star"
						/>
					</div>
				</Tooltip>
			</div>
			<div>
				<Tooltip content="Like">
					<div>
						<Checkbox
							aria-label="Like"
							checked={checkB}
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckB(target.checked);
							}}
							checkmarkIcon="favorite"
							checkmarkIconActive="purple"
						/>
					</div>
				</Tooltip>
			</div>
		</div>
	);
};

export const NestedGroupLayout = (args: IPropTypes) => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);

	const allChecked = () => checkA && checkB;
	const isIndeterminate = () => checkA || checkB;
	const [css, theme] = useStyletron();

	const placement = () => {
		return args.labelPlacement == 'left'
			? { paddingRight: 'var(--epods--space-inset-l)' }
			: { paddingLeft: 'var(--epods--space-inset-l)' };
	};
	return (
		<>
			<div style={{ display: 'inline-block', width: '300px' }}>
				<FormControlFieldset label="Default:">
					<div>
						<Checkbox
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckA(target.checked);
								setCheckB(target.checked);
							}}
							isIndeterminate={checkA || checkB}
							checked={checkA && checkB}
						>
							Indeterminate checkbox if not all subcheckboxes are checked
						</Checkbox>
						<div style={{ ...placement() }}>
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								checked={checkA}
								onChange={(e: any) => {
									const target = e.target as HTMLInputElement;
									setCheckA(target.checked);
								}}
							>
								First subcheckbox
							</Checkbox>
							<Checkbox
								aria-label="Checkbox label"
								description={args.description || 'Optional text'}
								checked={checkB}
								onChange={(e: any) => {
									const target = e.target as HTMLInputElement;
									setCheckB(target.checked);
								}}
							>
								Second subcheckbox
							</Checkbox>
						</div>
					</div>
				</FormControlFieldset>
			</div>
			<div style={{ display: 'inline-block', width: '300px' }}>
				<FormControlFieldset label="Error:">
					<div>
						<Checkbox
							aria-label="Checkbox label"
							description="Description with a not so quite long text, keep going"
							error
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckA(target.checked);
								setCheckB(target.checked);
							}}
							isIndeterminate={checkA || checkB}
							checked={checkA && checkB}
						>
							Indeterminate checkbox if not all subcheckboxes are checked
						</Checkbox>
						<div style={{ ...placement() }}>
							<Checkbox
								aria-label="Checkbox label"
								description="Description with a not so quite long text, keep going"
								error
								checked={checkA}
								onChange={(e: any) => {
									const target = e.target as HTMLInputElement;
									setCheckA(target.checked);
								}}
							>
								First subcheckbox
							</Checkbox>
							<Checkbox
								aria-label="Checkbox label"
								description="Description with a not so quite long text, keep going"
								error
								checked={checkB}
								onChange={(e: any) => {
									const target = e.target as HTMLInputElement;
									setCheckB(target.checked);
								}}
							>
								Second subcheckbox
							</Checkbox>
						</div>
					</div>
				</FormControlFieldset>
			</div>
			<div style={{ display: 'inline-block', width: '300px' }}>
				<FormControlFieldset label="Disabled:">
					<div>
						<Checkbox
							aria-label="Checkbox label"
							description="Description with a not so quite long text, keep going"
							disabled
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckA(target.checked);
								setCheckB(target.checked);
							}}
							isIndeterminate={checkA || checkB}
							checked={checkA && checkB}
						>
							Indeterminate checkbox if not all subcheckboxes are checked
						</Checkbox>
						<div style={{ ...placement() }}>
							<Checkbox
								aria-label="Checkbox label"
								description="Description with a not so quite long text, keep going"
								disabled
								checked={checkA}
								onChange={(e: any) => {
									const target = e.target as HTMLInputElement;
									setCheckA(target.checked);
								}}
							>
								First subcheckbox
							</Checkbox>
							<Checkbox
								aria-label="Checkbox label"
								description="Description with a not so quite long text, keep going"
								disabled
								checked={checkB}
								onChange={(e: any) => {
									const target = e.target as HTMLInputElement;
									setCheckB(target.checked);
								}}
							>
								Second subcheckbox
							</Checkbox>
						</div>
					</div>
				</FormControlFieldset>
			</div>
		</>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [css, theme] = useStyletron();

	const f = function (k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					width: '600px',
					padding: '16px',
				}}
			>
				<_Checkbox
					ref={myRef}
					overrides={{
						Label: {
							style: {
								fontStyle: 'oblique',
								color: theme.colors.primary,
							},
						},
					}}
					checked={true}
				>
					{'Checkbox label'}
				</_Checkbox>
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
								Label: {
									style: {
										fontStyle: 'oblique',
										color: theme.colors.primary,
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
