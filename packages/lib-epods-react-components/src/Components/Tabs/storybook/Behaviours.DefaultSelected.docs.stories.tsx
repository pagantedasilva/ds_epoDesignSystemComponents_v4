import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useCallback, useRef, useState } from 'react';
import { Tabs } from '..';
import { Column, DataTable } from '../../../Components/Data-table';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { PlaygroundLite } from '../../Input/storybook/_Playground.docs.stories';
import { Paragraph } from '../../Typography';
import { TItem } from '../types';

export default {
	title: 'Navigation/Tabs/Behaviours/Manage Selected',
	component: Tabs,
	parameters: {
		argTypes: {
			disabled: { table: { category: 'Theme and layout' } },
			reverse: { table: { category: 'Theme and layout' } },
			headerColor: { table: { category: 'Theme and layout' } },
			fill: {
				table: { category: 'Theme and layout' },
				control: {
					type: 'radio',
					options: ['fixed', 'intrinsic'],
				},
				defaultValue: 'intrinsic',
			},
			orientation: {
				table: { category: 'Theme and layout' },
				control: {
					type: 'radio',
					options: ['horizontal', 'vertical'],
				},
				defaultValue: 'horizontal',
			},
			arrows: { table: { disable: true, category: 'Theme and layout' } },
			fitTabs: { table: { category: 'Theme and layout' } },
			noUnderline: { table: { category: 'Theme and layout' } },
			size: {
				table: { category: 'Theme and Layout' },
				control: { type: 'radio', options: ['mini', 'compact', 'large', 'default'] },
				defaultValue: 'default',
			},
			children: { table: { disable: true } },
			items: { table: { disable: true } },
			activeKey: { table: { disable: true } },
			initTab: { table: { category: 'Control' } },
			activateOnFocus: { table: { category: 'Control' } },
			onChange: { table: { disable: true } },
			renderAll: { table: { disable: true } },
			// -----------------------------------
			id: { table: { disable: true } },
			key: { table: { disable: true } },
			ref: { table: { disable: true } },
			className: { table: { disable: true } },
			'root-ref': { table: { disable: true } },
			'root-role': { table: { disable: true } },
			'root-tabindex': { table: { disable: true } },
			'root-props': { table: { disable: true } },
			name: { table: { disable: true } },
			tabIndex: { table: { disable: true } },
			'input-props': { table: { disable: true } },
		},
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
			source: {
				type: 'code',
				code: `export const ManageSelected = () => {
	const [activeTab, setActiveTab] = React.useState<React.Key>(0);
	return (
		<Tabs activeKey={activeTab} onChange={(params) => setActiveTab(params.activeKey)}
			items={[
				{
					content: <div>
						<Paragraph >Content 1</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(1) }}>Next tab</Button>
					</div>,
					value: '0',
					title: 'First',
				},
				{
					content: <div>
						<Paragraph >Content 2</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(2) }}>Last tab</Button>
					</div>,
					value: '1',
					title: (<>Second <OpenInNew className="m-0 ml-xs" /></>),
				},
				{
					content: <div>
						<Paragraph >Content 3</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(0) }}>First tab</Button>
					</div>,
					value: '2',
					title: 'Tab without content',
				},
			]} />
	);
};`,
			},
		},
	},
};

export const TEST_TABS = () => {
	interface Props {
		readonly data: any[];
		readonly isLoading: boolean;
	}

	const [css] = useStyletron();
	const boldClass = css({ fontWeight: 'bold' });
	const toast = useRef<any>(null);
	const data: any = {
		suspendedUserDossiers: [
			{
				applicationNumber: '17168824',
				dossierNumber: 'EP17168824',
				suspendedDate: '2022-06-20',
			},
			{
				applicationNumber: '22224528',
				dossierNumber: 'EP22224528',
				suspendedDate: '2022-06-23',
			},
			{
				applicationNumber: '20929691',
				dossierNumber: 'EP20929691',
				suspendedDate: '2022-08-18',
			},
			{
				applicationNumber: 'IB2021000280',
				dossierNumber: 'SA1843883',
				suspendedDate: '2022-08-18',
			},
			{
				applicationNumber: '22700453',
				dossierNumber: 'EP22700453',
				suspendedDate: '2022-08-18',
			},
			{
				applicationNumber: '19958755',
				dossierNumber: 'EP19958755',
				suspendedDate: '2022-08-18',
			},
			{
				applicationNumber: '22700459',
				dossierNumber: 'EP22700459',
				suspendedDate: '2022-08-18',
			},
		],
	};
	const [items, setItems] = useState<any[]>(data ? data : []);

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};

	const getBodyText = useCallback<(value: any, toGet: any) => string>((value: any, toGet: any) => value[toGet], []);
	const getBodySuspendDate = useCallback<(value: any) => JSX.Element>(
		(value: any) => <p>{getBodyText(value, 'formattedSuspendedDate')}</p>,
		[getBodyText],
	);
	const getBodyDossierNumber = useCallback<(value: any) => JSX.Element>(
		(value: any) => <p>{getBodyText(value, 'dossierNumber')}</p>,
		[getBodyText],
	);
	const getBodyApplicationNumber = useCallback<(value: any) => JSX.Element>(
		(value: any) => <p>{getBodyText(value, 'applicationNumber')}</p>,
		[getBodyText],
	);

	const onColReorder = () => {
		toast.current.show({
			severity: 'success',
			summary: 'Column Reordered',
			life: 3000,
		});
	};

	const table = (
		<DataTable loading={false} value={items} onRowReorder={onRowReorder} onColReorder={onColReorder}>
			<Column
				header={<b className={boldClass}>Suspended date</b>}
				columnKey="suspendedDate"
				field="text"
				filterMatchMode="contains"
				body={getBodySuspendDate}
				filterField="formattedSuspendedDate"
				sortField="formattedSuspendedDate"
				sortable
				filter={true}
				filterPlaceholder="Suspended date..."
			/>
			<Column
				header={<b className={boldClass}>Dossier number</b>}
				columnKey="dossierNumber"
				field="text"
				filterMatchMode="contains"
				body={getBodyDossierNumber}
				filterField="dossierNumber"
				sortField="dossierNumber"
				sortable
				filter={true}
				filterPlaceholder="Dossier number..."
			/>
			<Column
				header={<b className={boldClass}>Application number</b>}
				columnKey="appNumber"
				field="text"
				filterMatchMode="contains"
				body={getBodyApplicationNumber}
				filterField="applicationNumber"
				sortField="applicationNumber"
				sortable
				filter={true}
				filterPlaceholder="Application number..."
			/>
		</DataTable>
	);
	const SuspendTabs: TItem[] = [
		{
			content: table,
			title: 'USER',
			value: 'USER',
		},
		{
			content: <PlaygroundLite />,
			title: 'ALL',
			value: 'ALL',
		},
	];
	const [currentTab, setCurrentTab] = useState<any>(0);
	const handleChange = ({ activeKey }: { activeKey: any }) => {
		setCurrentTab(activeKey);
	};

	return (
		<Tabs
			fill="intrinsic"
			orientation="horizontal"
			size="large"
			initTab={0}
			items={SuspendTabs}
			className="h-100"
			onChange={handleChange}
			activeKey={currentTab}
		/>
	);
};

export const ManageSelected = () => {
	const [activeTab, setActiveTab] = React.useState<React.Key>(0);
	return (
		<Tabs
			activeKey={activeTab}
			onChange={params => setActiveTab(params.activeKey)}
			items={[
				{
					content: (
						<div>
							<Paragraph>Content 1</Paragraph>
							<Button
								className="ml-auto"
								onClick={() => {
									setActiveTab(1);
								}}
							>
								Next tab
							</Button>
						</div>
					),
					value: '0',
					title: 'First',
				},
				{
					content: (
						<div>
							<Paragraph>Content 2</Paragraph>
							<Button
								className="ml-auto"
								onClick={() => {
									setActiveTab(2);
								}}
							>
								Last tab
							</Button>
						</div>
					),
					value: '1',
					title: (
						<>
							Second <OpenInNew className="m-0 ml-xs" />
						</>
					),
				},
				{
					content: (
						<div>
							<Paragraph>Content 3</Paragraph>
							<Button
								className="ml-auto"
								onClick={() => {
									setActiveTab(0);
								}}
							>
								First tab
							</Button>
						</div>
					),
					value: '2',
					title: 'Tab without content',
				},
			]}
		/>
	);
};
