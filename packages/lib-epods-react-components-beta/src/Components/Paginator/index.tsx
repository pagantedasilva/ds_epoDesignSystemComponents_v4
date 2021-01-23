import React from 'react';
import { Pagination as PaginationUI } from 'baseui/pagination';
import { IPaginationProps } from './doc';
import { overrides } from './overrides';

/*
export { Skeleton } from "baseui/skeleton";
/*/
export const Pagination = (props: IPaginationProps) => {
	const [currentPage, setCurrentPage] = React.useState(1);
	const { ...rest } = props;
	return (
		<PaginationUI
			numPages={20}
			currentPage={currentPage}
			onPageChange={({ nextPage }) => {
				setCurrentPage(Math.min(Math.max(nextPage, 1), 20));
			}}
			overrides={overrides}
			/* {...rest} TODO: review */
		/>
	);
};
//*/
