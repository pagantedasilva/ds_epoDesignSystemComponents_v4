import * as React from 'react';
import { ApplicationNumber } from '../index';
import { FormControl } from '../../Form-control';
import { Dropdown } from '../../Dropdown';
import { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { TContextMenuItems, TPhaseTypes, TProcedureTypes } from '../types';
import { NestedMenus, StatefulMenu } from 'baseui/menu';
import { PLACEMENT, StatefulPopover } from 'baseui/popover';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';
import { numberLiteralTypeAnnotation } from '@babel/types';

export default {
	title: 'Information/ApplicationNumber',
	component: ApplicationNumber,
	argTypes: {
		language: { table: { category: 'Layout' } },
		phase: { table: { category: 'Layout' } },
		number: { table: { category: 'Layout' } },
		dossierNumber: { table: { category: 'Layout' } },
		contextMenu: { table: { category: 'Layout' } },
	},
	parameters: {
		actions: {},
		docs: {
			source: {},
			description: {
				component: '',
			},
		},
	},
};

const phaseOptions = [
	{ label: 'Search', id: 'search' },
	{ label: 'Examination', id: 'examination' },
	{ label: 'Opposition', id: 'opposition' },
	{ label: 'Appeal', id: 'appeal' },
	{ label: 'Post grand', id: 'post grand' },
	{ label: 'Intake', id: 'intake' },
	{ label: 'Receiving Section/Office', id: 'receiving section office' },
	{ label: 'Default', id: 'default' },
];

const getApplicationNumberOptions = () => {
	const appNumbers = [
		{ number: '1234 567 89', procedureType: 'PCT', id: 'pct' },
		{ number: '1234 567 89', procedureType: 'EP', id: 'ep' },
		{ number: '1234 567 89', procedureType: 'BO', id: 'ns_bo' },
		{ number: '1234 567 89', procedureType: 'FA', id: 'ns_fa' },
		{ number: '1234 567 89', procedureType: 'FS', id: 'ns_fs' },
		{ number: '1234 567 89', procedureType: 'GO', id: 'ns_go' },
		{ number: '1234 567 89', procedureType: 'RO', id: 'ns_ro' },
		{ number: '1234 567 89', procedureType: 'CO', id: 'ns_co' },
		{ number: '1234 567 89', procedureType: 'IO', id: 'ns_io' },
		{ number: '1234 567 89', procedureType: 'MO', id: 'ns_mo' },
		{ number: '1234 567 89', procedureType: 'SN', id: 'ns_sn' },
		{ number: '1234 567 89', procedureType: 'LT', id: 'ns_lt' },
		{ number: '1234 567 89', procedureType: 'NO', id: 'ns_no' },
		{ number: '1234 567 89', procedureType: 'TO', id: 'ns_to' },
		{ number: '1234 567 89', procedureType: 'Default', id: 'ns_default' },
		{ number: '1234 567 89', procedureType: 'missing', id: 'Invalid' },
	];

	return appNumbers.map(
		({ number, procedureType, ...rest }: { id: string; procedureType: string; number: string }) => ({
			label: `${procedureType} ${number}`,
			number,
			...rest,
		}),
	);
};

export const Basic = () => {
	const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
		{ label: 'Search', id: 'search' },
	]);
	const [appNumberValue, setAppNumberValue] = useState<
		{ label: string; id: TProcedureTypes; number: string; procedureType: string }[]
	>([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
	const [css] = useStyletron();

	return (
		<div className="d-flex flex-column align-items-center">
			<div className="d-flex">
				<FormControl caption="Select the phase" label={<>Phase</>}>
					<Dropdown
						className={css({ width: '350px', marginRight: '2rem' })}
						id="epo-dropdown-82728"
						value={phaseValue}
						onChange={params => setPhaseValue(params.value)}
						options={phaseOptions}
					/>
				</FormControl>
				<FormControl caption="Select the application number" label={<>Application number</>}>
					<Dropdown
						className={css({ width: '200px' })}
						id="epo-dropdown-82729"
						value={appNumberValue}
						onChange={params => setAppNumberValue(params.value)}
						options={getApplicationNumberOptions()}
					/>
				</FormControl>
			</div>
			<div className="mt-l">
				<ApplicationNumber
					phase={phaseValue[0].id}
					number={appNumberValue[0].number}
					procedureType={appNumberValue[0].id}
				/>
			</div>
		</div>
	);
};

export const ApplicationNumberWithoutPhase = () => {
	const [appNumberValue, setAppNumberValue] = useState<
		{ label: string; id: TProcedureTypes; number: string; procedureType: string }[]
	>([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
	const [css] = useStyletron();

	return (
		<div className="d-flex flex-column align-items-center">
			<div className="d-flex">
				<FormControl caption="Select the application number" label={<>Application number</>}>
					<Dropdown
						className={css({ width: '30rem' })}
						id="epo-dropdown-82729"
						value={appNumberValue}
						onChange={params => setAppNumberValue(params.value)}
						options={getApplicationNumberOptions()}
					/>
				</FormControl>
			</div>
			<div className="mt-l">
				<ApplicationNumber number={appNumberValue[0].number} procedureType={appNumberValue[0].id} />
			</div>
		</div>
	);
};

export const DisplayDossierNumber = () => {
	const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
		{ label: 'Search', id: 'search' },
	]);
	const [appNumberValue, setAppNumberValue] = useState<
		{ label: string; id: TProcedureTypes; number: string; procedureType: string }[]
	>([{ label: 'PCT 1234 567 89', id: 'pct', number: '1234 567 89', procedureType: 'PCT' }]);
	const [css] = useStyletron();

	return (
		<div className="d-flex flex-column align-items-center">
			<div className="d-flex">
				<FormControl caption="Select the phase" label={<>Phase</>}>
					<Dropdown
						className={css({ width: '30rem', marginRight: '2rem' })}
						id="epo-dropdown-82728"
						value={phaseValue}
						onChange={params => setPhaseValue(params.value)}
						options={phaseOptions}
					/>
				</FormControl>
				<FormControl caption="Select the application number" label={<>Application number</>}>
					<Dropdown
						className={css({ width: '30rem' })}
						id="epo-dropdown-82729"
						value={appNumberValue}
						onChange={params => setAppNumberValue(params.value)}
						options={getApplicationNumberOptions()}
					/>
				</FormControl>
			</div>
			<div className="mt-l">
				<ApplicationNumber
					phase={phaseValue[0].id}
					number={appNumberValue[0].number}
					procedureType={appNumberValue[0].id}
					dossierNumber="SA 154 38987"
				/>
			</div>
		</div>
	);
};

// const ListItemStyle = ({ $isHighlighted, $disabled }: { $isHighlighted: boolean; $disabled: boolean }) => {
// 	return {
// 		color: $disabled ? 'var(--epods--color-grey-600)' : 'var(--epods--color-grey-950)',
// 		marginLeft: '0.4rem',
// 		marginRight: '0.4rem',
// 		backgroundColor: $isHighlighted && !$disabled ? 'var(--epods--color-blue-50)' : 'none',
// 		borderRadius: $disabled ? 0 : 'var(--epods--border-radius)',
// 		border: 'var(--epods--border-width) solid transparent',
// 		borderBottom: $disabled
// 			? 'var(--epods--border-width) solid var(--epods--color-grey-600)'
// 			: 'var(--epods--border-width) solid var(--epods--color-grey-0)',
// 		':hover': {
// 			border: $disabled
// 				? 'var(--epods--border-width) solid transparent'
// 				: '1px solid var(--epods--color-grey-950)',
// 			backgroundColor: 'transparent',
// 		},
// 	};
// };

// const SampleMenu = props => {
// 	const [css] = useStyletron();

// 	return (
// 		<StatefulMenu
// 			items={props.items}
// 			onItemSelect={item => {
// 				props.onItemSelect(item);
// 				props.close();
// 			}}
// 			overrides={{
// 				List: {
// 					style: {
// 						width: '24.8rem',
// 					},
// 				},
// 				Option: {
// 					props: {
// 						getItemLabel: (item: any) => {
// 							const flexJustifyItems = item.iconAfter ? ' justify-content-between' : '';

// 							return (
// 								<div className={`d-flex align-items-center ${flexJustifyItems}`}>
// 									{item.iconBefore && (
// 										<MIcon
// 											icon={item.iconBefore}
// 											size="var(--epods--icon-size-small)"
// 											color="var(--epods--color-grey-900)"
// 											title={item.icon}
// 											className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
// 										/>
// 									)}
// 									{item.label}
// 									{item.iconAfter && (
// 										<MIcon
// 											icon={item.iconAfter}
// 											size="var(--epods--icon-size-small)"
// 											color="var(--epods--color-grey-900)"
// 											title={item.icon}
// 											className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
// 										/>
// 									)}
// 								</div>
// 							);
// 						},
// 						overrides: {
// 							ListItem: {
// 								style: ListItemStyle,
// 							},
// 						},
// 					},
// 				},
// 			}}
// 		/>
// 	);
// };

// const SamplePopover = (props: { items: TContextMenuItems[]; appNumber: string; dossierNumber: string }) => {
// 	const onItemSelect = (parameter: any) => {
// 		if (parameter.item.label.toLowerCase().includes('copy')) {
// 			const copyValues = [
// 				{
// 					isValid: parameter.item.label.toLowerCase().includes('application number'),
// 					value: props.appNumber,
// 				},
// 				{
// 					isValid: parameter.item.label.toLowerCase().includes('dossier'),
// 					value: props.dossierNumber,
// 				},
// 			];

// 			const foundItem = copyValues.find(item => item.isValid);

// 			if (foundItem.value) {
// 				navigator.clipboard.writeText(foundItem.value);
// 			}
// 		}
// 	};

// 	return (
// 		<StatefulPopover
// 			focusLock
// 			placement={PLACEMENT.bottomLeft}
// 			content={({ close }) => (
// 				<NestedMenus>
// 					<SampleMenu close={close} items={props.items} onItemSelect={onItemSelect} />
// 				</NestedMenus>
// 			)}
// 		>
// 			<Button
// 				className="ml-s h-auto p-xs"
// 				theme="tertiary"
// 				endEnhancer={() => <MIcon icon="more_vert" size="2.4rem" title="Open menu" />}
// 			/>
// 		</StatefulPopover>
// 	);
// };

// export const ApplicationNumberWithMenu = () => {
// 	const [phaseValue, setPhaseValue] = useState<{ label: string; id: TPhaseTypes }[]>([
// 		{ label: 'Search', id: 'search' },
// 	]);
// 	const [appNumberValue, setAppNumberValue] = useState<{ label: string; id: string }[]>([
// 		{ label: 'PCT 1234 567 89', id: 'pct' },
// 	]);
// 	const [css] = useStyletron();

// 	const menuItems = [
// 		{ label: 'Copy application number', iconBefore: 'create' },
// 		{ label: 'Copy dossier number', iconBefore: 'create' },
// 		{ label: 'Share with...', iconBefore: 'share' },
// 		{ label: 'Open in:', disabled: true },
// 		{ label: 'DI+', iconAfter: 'launch', href: '//www.example.com/apple' },
// 		{ label: 'Phoenix', iconAfter: 'launch', href: '//www.example.com/apple' },
// 		{ label: 'Muse', iconAfter: 'launch', href: '//www.example.com/apple' },
// 	];
// 	const dossierNumber = 'SA 154 38987';

// 	return (
// 		<div className="d-flex flex-column align-items-center">
// 			<div className="d-flex">
// 				<FormControl caption="Select the phase" label={<>Phase</>}>
// 					<Dropdown
// 						className={css({ width: '30rem', marginRight: '2rem' })}
// 						id="epo-dropdown-82728"
// 						value={phaseValue}
// 						onChange={params => setPhaseValue(params.value)}
// 						options={phaseOptions}
// 					/>
// 				</FormControl>
// 				<FormControl caption="Select the application number" label={<>Application number</>}>
// 					<Dropdown
// 						className={css({ width: '30rem' })}
// 						id="epo-dropdown-82729"
// 						value={appNumberValue}
// 						onChange={params => setAppNumberValue(params.value)}
// 						options={appNumberOptions}
// 					/>
// 				</FormControl>
// 			</div>
// 			<div className="mt-l">
// 				<ApplicationNumber
// 					phase={phaseValue[0].id || 'default'}
// 					number={appNumberValue[0].label || 'default'}
// 					dossierNumber="SA 154 38987"
// 					contextMenu={
// 						<SamplePopover
// 							items={menuItems}
// 							appNumber={appNumberValue[0].label}
// 							dossierNumber={dossierNumber}
// 						/>
// 					}
// 				/>
// 			</div>
// 		</div>
// 	);
// };
