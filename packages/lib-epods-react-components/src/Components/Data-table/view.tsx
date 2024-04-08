import { DataTable } from 'primereact/datatable';
import React from 'react';
import meta from '../../meta-data.json';
import { Feedback } from '../Feedback';
import { IDummyProps } from './types';

import 'primereact/resources/themes/lara-light-cyan/theme.css'; //TODO: Replace with DS custom theme

export const View = (props: IDummyProps) => {
	const { emptyMessage, ...rest } = props;

	const feedbackEmptyMessage = (
		<div style={{ display: 'inline-flex' }}>
			<Feedback closeable={false} displayBlock={true} theme="warning" text={emptyMessage} children />
		</div>
	);

	return (
		<div
			data-epo={`epo-data-table-${meta.version}`}
			{...{ part: `epo-data-table-${meta.version}` }}
			className={`epo-data-table-${meta.version}`}
		>
			<DataTable
				{...rest}
				emptyMessage={typeof emptyMessage === 'string' ? feedbackEmptyMessage : emptyMessage}
			></DataTable>
		</div>
	);
};
