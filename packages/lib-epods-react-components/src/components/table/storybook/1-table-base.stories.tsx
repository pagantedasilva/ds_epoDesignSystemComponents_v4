import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Table, Button, Feedback as EpoFeedback } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-table-' });
import { State, Store } from '@sambego/storybook-state';
import { DataTable } from 'components/index';

export default {
	title: 'Table',
	component: Table,
};

const store = new Store({
	data: [
		[
			'Marlyn',
			'Engineering',
			<>
				<EpoFeedback key="f1" text={'- 20%'} kind="error" link={undefined} />
			</>,
			<>
				<Button key="Button" theme="minimal small" iconBefore="trending_down" />
				<Button key="Button1" theme="minimal small" iconBefore="info" />
				<Button key="Button2" theme="minimal small" iconBefore="warning" />
			</>,
		],
		[
			'Luther',
			'Marketing',
			<>
				<EpoFeedback key="f1" text={'+ 50%'} kind="success" link={undefined} />
			</>,
			<>
				<Button key="Button" theme="minimal small" iconBefore="trending_up" />
				<Button key="Button1" theme="minimal small" iconBefore="info" />
				<Button key="Button2" theme="minimal small" iconBefore="warning" />
			</>,
		],
		[
			'Kiera',
			'Operations',
			<>
				<EpoFeedback key="f1" text={'+ 40%'} kind="success" link={undefined} />
			</>,
			<>
				<Button key="Button" theme="minimal small" iconBefore="trending_up" />
				<Button key="Button1" theme="minimal small" iconBefore="info" />
				<Button key="Button2" theme="minimal small" iconBefore="warning" />
			</>,
		],
		[
			'Edna',
			'Design',
			<>
				<EpoFeedback key="f1" text={'+ 700%'} kind="success" link={undefined} />
			</>,
			<>
				<Button key="Button" theme="minimal small" iconBefore="trending_up" />
				<Button key="Button1" theme="minimal small" iconBefore="info" />
				<Button key="Button2" theme="minimal small" iconBefore="warning" />
			</>,
		],
		[
			'Dorris',
			'Legal',
			<EpoFeedback key="f1" text={'- 33%'} kind="error" link={undefined} />,
			<>
				<Button key="Button" theme="minimal small" iconBefore="trending_down" />
				<Button key="Button1" theme="minimal small" iconBefore="info" />
				<Button key="Button2" theme="minimal small" iconBefore="warning" />
			</>,
		],
	],
	columns: ['Name', 'Role', 'Delta', 'Actions'],
});

storiesOf('Table', module)
	.addParameters({
		info: { disable: false, propTables: [Table], inline: false },
	})
	.add('Table base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return <Table data={state.data} columns={state.columns} />;
				}}
			</State>
			<DataTable></DataTable>
		</StyletronProvider>
	));
