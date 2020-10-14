import React, { useState } from 'react';

import { useStyletron, ThemeProvider } from 'baseui';
import { IDummyProps, ISmartState } from './types';
import { DataTable } from 'primereact/datatable';
import 'primeicons/primeicons.css';
import './styles.scss';
import './styles-theme.scss';
import './styles-custom.scss';
import './styles-subcomponents.scss';

const View = (props: IDummyProps) => {
	const { value, stripped = false, greyHeader = false, ...rest } = props;
	const [useCss] = useStyletron();
	let tableStyles = greyHeader ? 'epods-datatable-gray ' : '';
	tableStyles = stripped ? tableStyles + 'epods-datatable-striped ' : tableStyles;
	tableStyles = props.spacing ? tableStyles + props.spacing : tableStyles;
	tableStyles = props.justifyCenterHeader ? tableStyles + 'epods-datatable-justifyCenter ' : tableStyles;
	return (
		<div className={tableStyles}>
			<DataTable value={value || []} {...rest}></DataTable>
		</div>
	);
};

export default View;
