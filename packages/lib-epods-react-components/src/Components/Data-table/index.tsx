import React, { useEffect, useMemo, useState } from 'react';
import { ISmartProps } from './types';
import { Dropdown } from '../Dropdown';
import { View } from './view';
import { Column } from '../Column';
import { Row } from '../Row';
import { ColumnGroup } from '../Column-group';
import { Paginator } from '../Paginator-prime';

export { Column, Row, ColumnGroup };

export const PAGINATOR_TYPE = 'GoToLabel';
export const ROWS_PER_PAGE = 3;

const getPageNumber = (inputNumber: any, totalPages: any) => {
	if (isNaN(parseInt(inputNumber))) return;

	if (inputNumber <= 0) return 1;

	if (parseInt(inputNumber) > totalPages) return totalPages;

	return inputNumber;
};

export type DataTableProps = ISmartProps;

export const DataTable = React.forwardRef((props: ISmartProps, ref: any) => {
	const { columns, value, hideColumns } = props;

	const [selectedColumns, setSelectedColumns] = React.useState(columns);
	const [firstPage, setFirstPage] = useState<number>(0);
	const [currentPage, setCurrentPage] = useState<number | undefined>(1);
	const [customRows, setCustomRows] = useState(ROWS_PER_PAGE);
	const [data, setData] = useState<any[]>([]);
	const [totalFilteredRecords, setFilteredTotalRecords] = useState<number>();

	const onColumnToggle = (event: any) => {
		const selectedColumns = event.value;
		const orderedSelectedColumns =
			columns &&
			columns.filter((col: any) =>
				selectedColumns.some((sCol: any) => {
					return sCol.id === col.field;
				}),
			);

		setSelectedColumns(orderedSelectedColumns);
	};

	const handleChangeCurrentPage = (newPage: any) => {
		const pageNumber = getPageNumber(newPage, Math.ceil(data.length / customRows));

		setCurrentPage(pageNumber);
	};

	const onCustomPageChange = (event: any) => {
		setFirstPage(event.first);
		setCustomRows(event.rows);
		setCurrentPage(event.page + 1);
	};

	const totalRecords = useMemo(() => {
		return totalFilteredRecords ? totalFilteredRecords : data.length;
	}, [data, totalFilteredRecords]);

	const headerContent = (
		<div style={{ textAlign: 'left', width: '20em' }}>
			<Dropdown
				preset="multi"
				onChange={(e: any) => onColumnToggle(e)}
				value={selectedColumns?.map(value => {
					return { id: value.field, label: value.header };
				})}
				options={columns?.map(value => {
					return { id: value.field, label: value.header };
				})}
			/>
		</div>
	);

	let newProps = { ...props };

	if (hideColumns === 'header') {
		newProps = { ...props, header: headerContent };
	}

	if (hideColumns === 'footer') {
		newProps = { ...props, footer: headerContent };
	}

	const columnComponents =
		selectedColumns &&
		selectedColumns.map(col => {
			return <Column key={col.field} field={col.field} header={col.header} />;
		});

	useEffect(() => {
		setData(
			value && value.length
				? value.map(item => {
						return { ...item, toEdit: false };
				  })
				: [],
		);
	}, [value]);

	return (
		<>
			<View
				rootref={ref}
				rows={customRows}
				onPage={() => {}}
				first={firstPage}
				paginator={false}
				onValueChange={(tableItems: any[]) => {
					setFilteredTotalRecords(tableItems?.length);
				}}
				{...newProps}
			>
				{props.children}
				{columnComponents}
			</View>
			{value && value.length && (
				<Paginator
					paginatorTemplate={PAGINATOR_TYPE}
					first={firstPage}
					page={currentPage}
					rows={customRows}
					totalRecords={totalRecords}
					setCurrentPage={handleChangeCurrentPage}
					setCustomFirst={setFirstPage}
					onPageChange={onCustomPageChange}
				/>
			)}
		</>
	);
});
