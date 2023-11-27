import { Paginator, PaginatorTemplateOptions } from 'primereact/paginator';
import React from 'react';
import * as meta from '../../meta-data.json';
import { getPaginatorTemplate } from './templates';
import { IDummyProps } from './types';

export const View = (props: IDummyProps) => {
	const { onPageChange, rootRef, page, template, setCurrentPage, setCustomFirst, ...rest } = props;

	const paginatorStyle: PaginatorTemplateOptions = getPaginatorTemplate({
		...props,
		page,
		setCurrentPage,
		setCustomFirst,
	});

	return (
		<div
			data-epo={`epo-paginator-${meta.version}`}
			{...{ part: `epo-paginator-${meta.version}` }}
			className={`epo-paginator-${meta.version}`}
		>
			<Paginator
				template={paginatorStyle}
				onPageChange={onPageChange}
				currentPageReportTemplate={'{currentPage} of {totalPages}'}
				ref={rootRef}
				{...rest}
			></Paginator>
		</div>
	);
};
