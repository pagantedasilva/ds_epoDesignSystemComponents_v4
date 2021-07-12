// import React from 'react';
// import { DataTable } from '../';
// import { Column } from '../../';

// //
// import { Tag } from '../../Tag';

// export default {
// 	title: 'Information/DataTable2',
// 	component: DataTable,
// 	argTypes: {},
// 	parameters: {
// 		docs: {
// 			description: {
// 				component: '',
// 			},
// 		},
// 	},
// };
// type Item = {
// 	name: string;
// 	age: number;
// 	club: string;
// 	position: 'ST' | 'RW' | 'LW';
// };
// export const Simple = () => {
// 	const data = React.useMemo<Item[]>(
// 		() => [
// 			{
// 				name: 'Cristiano Ronaldo',
// 				age: 34,
// 				club: 'Juventus',
// 				position: 'ST',
// 			},
// 			{
// 				name: 'Lionel Messi',
// 				age: 33,
// 				club: 'Barcelona',
// 				position: 'RW',
// 			},
// 		],
// 		[],
// 	);
// 	return (
// 		<>
// 			<DataTable<Item>
// 				columns={[
// 					{
// 						Header: 'Name',
// 						accessor: 'name',
// 					},
// 					{
// 						Header: 'Age',
// 						accessor: 'age',
// 					},
// 				]}
// 				data={data}
// 			/>
// 			<DataTable<Item> hasGlobalFilter data={data}>
// 				<Column field="name" header="Name" filter sortable />
// 				<Column field="age" header="Age" />
// 				<Column
// 					field="position"
// 					header="Position"
// 					body={value => <Tag closeable={false}>{value.data.age}</Tag>}
// 				/>
// 			</DataTable>
// 		</>
// 	);
// };
