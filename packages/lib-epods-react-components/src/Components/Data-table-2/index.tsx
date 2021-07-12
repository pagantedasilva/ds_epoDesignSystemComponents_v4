// import React from 'react';
// import { Column as PrimeColumn } from '../../';
// import {
// 	CellProps,
// 	Column,
// 	Row,
// 	useTable,
// 	useSortBy,
// 	PluginHook,
// 	useGlobalFilter,
// 	useFilters,
// 	useGroupBy,
// 	useRowSelect,
// 	TableOptions,
// 	UseFiltersInstanceProps,
// 	UseFiltersColumnProps,
// } from 'react-table';

// import { Input } from '..';

// type Props<T extends object> = {
// 	data: T[];
// 	columns?: Column<T>[];
// 	children?: React.ReactElement<PrimeColumn.ColumnProps>[];

// 	hasGlobalFilter?: boolean;
// };

// export function DataTable<Item extends object>(props: Props<Item>): React.ReactElement<any, any> | null {
// 	const { data } = props;

// 	const [isSortable, setIsSortable] = React.useState(false);
// 	const [isFilterable, setIsFilterable] = React.useState(false);
// 	let columns: Column<Item>[] = React.useMemo(() => {
// 		return props.columns
// 			? props.columns
// 			: props.children?.reduce(
// 					(
// 						acc: Column<Item>[],
// 						childrenItem: React.ReactElement<PrimeColumn.ColumnProps>,
// 					): Column<Item>[] => {
// 						if (childrenItem.type !== PrimeColumn) {
// 							return acc;
// 						}

// 						const childrenElement = childrenItem as React.ReactElement<PrimeColumn.ColumnProps>;

// 						if (!childrenElement.props.header || !childrenElement.props.field) {
// 							throw new Error('Invalid usage of Column');
// 						}

// 						if (childrenElement.props.sortable) {
// 							setIsSortable(true);
// 						}

// 						if (childrenElement.props.filter) {
// 							setIsFilterable(true);
// 						}
// 						const c: Column<Item> = {
// 							Header: childrenElement.props.header,
// 							accessor: childrenElement.props.field,
// 							...(childrenElement.props.body
// 								? {
// 										accessor: childrenElement.props.field || '',
// 										Cell: ({ row }: CellProps<Item>) => {
// 											console.log('row', row);
// 											if (typeof childrenElement.props.body === 'function') {
// 												return childrenElement.props.body({ data: row.values }, {});
// 											}

// 											return String(row.values);
// 										},
// 										Filter: ({ column }: { column: UseFiltersColumnProps<Item> }) => (
// 											<input
// 												value={column.filterValue || ''}
// 												onChange={e => {
// 													column.setFilter(e.target.value || undefined); // Set undefined to remove the filter entirely
// 												}}
// 												placeholder={
// 													childrenElement.props.filterPlaceholder ?? `Search records...`
// 												}
// 											/>
// 										),
// 								  }
// 								: {}),
// 						};
// 						return acc.concat([c]);
// 					},
// 					[],
// 			  ) ?? [];
// 	}, [props.columns, props.children]);

// 	const plugins = React.useMemo<PluginHook<Item>[]>(() => {
// 		let _plugins: PluginHook<Item>[] = [];

// 		if (isFilterable) {
// 			_plugins = _plugins.concat([useFilters]);
// 		}

// 		if (props.hasGlobalFilter) {
// 			_plugins = _plugins.concat([useGlobalFilter]);
// 		}

// 		if (isSortable) {
// 			_plugins = plugins.concat([useSortBy]);
// 		}

// 		return _plugins;
// 	}, [isFilterable, isSortable, props.hasGlobalFilter]);

// 	const defaultColumn = React.useMemo(
// 		() =>
// 			({
// 				Filter: ({ column }: { column: UseFiltersColumnProps<Item> }) => {
// 					const count = column.preFilteredRows.length;

// 					return (
// 						<input
// 							value={column.filterValue || ''}
// 							onChange={e => {
// 								column.setFilter(e.target.value || undefined); // Set undefined to remove the filter entirely
// 							}}
// 							placeholder={`Search ${count} records...`}
// 						/>
// 					);
// 				},
// 			} as TableOptions<Item>['defaultColumn']),
// 		[],
// 	);

// 	const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow, state, setGlobalFilter } = useTable<Item>(
// 		{
// 			columns,
// 			data,
// 			defaultColumn,
// 		},
// 		...plugins,
// 	);

// 	return (
// 		<>
// 			{/* <pre>{JSON.stringify(props, null, 2)}</pre> */}
// 			<div className="p-datatable-title p-datatable-divider">
// 				<h3>Table title</h3>
// 				{props.hasGlobalFilter ? (
// 					<div className="p-datatable-search">
// 						<Input
// 							type="search"
// 							// @ts-ignore
// 							value={state.globalFilter}
// 							onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
// 								console.log('event.target.value', event.target.value);
// 								setGlobalFilter(event.target.value);
// 							}}
// 							placeholder="Global Search"
// 							aria-label="Real label"
// 							iconBefore="search"
// 						/>
// 					</div>
// 				) : null}
// 			</div>
// 			<table {...getTableProps()}>
// 				<thead>
// 					{headerGroups.map(headerGroup => (
// 						<tr {...headerGroup.getHeaderGroupProps()}>
// 							{headerGroup.headers.map(column => (
// 								<th {...column.getHeaderProps()}>
// 									<div>
// 										{/* <pre>{JSON.stringify(column.getSortByToggleProps, null, 2)}</pre> */}

// 										<span
// 											{...(column.getSortByToggleProps
// 												? (column.getSortByToggleProps as Function)()
// 												: {})}
// 										>
// 											{column.render('Header')}
// 											{/* Add a sort direction indicator */}
// 											{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}
// 										</span>
// 									</div>
// 									<div>{column.canFilter ? column.render('Filter') : null}</div>
// 								</th>
// 							))}
// 						</tr>
// 					))}
// 				</thead>
// 				<tbody {...getTableBodyProps()}>
// 					{rows.map(row => {
// 						prepareRow(row);
// 						return (
// 							<tr {...row.getRowProps()}>
// 								{row.cells.map(cell => (
// 									<td {...cell.getCellProps()}>{cell.render('Cell')}</td>
// 								))}
// 							</tr>
// 						);
// 					})}
// 				</tbody>
// 			</table>
// 			<pre>{JSON.stringify(state)}</pre>
// 		</>
// 	);
// }
