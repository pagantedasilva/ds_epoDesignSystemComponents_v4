import React, { forwardRef } from 'react';
import { useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { DataTable } from 'primereact/datatable';
import 'primeicons/primeicons.css'; // TODO: remove
import './styles.scss';
import './styles-theme.scss';
import './styles-custom.scss';
import './styles-subcomponents.scss';

const ViewTable = (props: IDummyProps, ref: any) => {
	const { value, stripped = false, greyHeader = false, ...rest } = props;
	const [useCss] = useStyletron();
	let tableStyles = greyHeader ? 'epods-datatable-gray ' : '';
	tableStyles = stripped ? tableStyles + 'epods-datatable-striped ' : tableStyles;
	tableStyles = props.spacing ? tableStyles + props.spacing : tableStyles;
	tableStyles = props.justifyCenterHeader ? tableStyles + 'epods-datatable-justifyCenter ' : tableStyles;
	return (
		<div className={tableStyles}>
			<DataTable ref={ref} value={value || []} {...rest}></DataTable>
		</div>
	);
};

export const View = forwardRef(ViewTable);