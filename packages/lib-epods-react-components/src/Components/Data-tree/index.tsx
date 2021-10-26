import React, { useEffect, useState } from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { Column } from '../Column';
import { Row } from '../Row';
import { ColumnGroup } from '../Column-group';
import { Paginator } from '../Paginator-prime';
import { PaginatorTemplateOptions } from '../Paginator-prime/types';

export { Column, Row, ColumnGroup };

export const PAGINATOR_TYPE = 'GoToLabel';

export type DataTreeProps = ISmartProps;

export const DataTree = React.forwardRef((props: ISmartProps, ref: any) => {
	const { forwardedRef, value, rowsPerPage = 2, ...rest } = props;

	const [firstPage, setFirstPage] = useState<number>(0);
	const [currentPage, setCurrentPage] = useState<number | undefined>(1);
	const [customRows, setCustomRows] = useState(rowsPerPage);
	const [data, setData] = useState<any[]>([]);
	const [totalFilteredRecords, setFilteredTotalRecords] = useState<number>(0);

	const getPageNumber = (inputNumber: any, totalPages: any) => {
		if (isNaN(parseInt(inputNumber))) return;

		if (inputNumber <= 0) return 1;

		if (parseInt(inputNumber) > totalPages) return totalPages;

		return inputNumber;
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

	useEffect(() => {
		setData(
			value && value.length
				? value.map(item => {
						return {
							...item,
							toEdit: false,
						};
				  })
				: [],
		);
	}, [value]);

	// This is needed in order to get the total number of records in the DataTree
	const ItemsLabel: PaginatorTemplateOptions = {
		layout: 'CurrentPageReport',
		CurrentPageReport: (options: any) => {
			const { totalRecords } = options;

			if (totalRecords !== totalFilteredRecords) {
				// Do not remove setTimeout. It is needed in order to make setState synchronous
				setTimeout(() => setFilteredTotalRecords(totalRecords), 0);
			}

			return <></>;
		},
	};

	return (
		<>
			<View
				rootref={ref}
				paginatorTemplate={ItemsLabel}
				rows={customRows}
				onPage={() => {}}
				first={firstPage}
				paginator
				value={value}
				{...rest}
			/>

			{value && value.length && (
				<Paginator
					paginatorTemplate={PAGINATOR_TYPE}
					first={firstPage}
					page={currentPage}
					rows={customRows}
					totalRecords={totalFilteredRecords}
					setCurrentPage={handleChangeCurrentPage}
					setCustomFirst={setFirstPage}
					onPageChange={onCustomPageChange}
				/>
			)}
		</>
	);
});
