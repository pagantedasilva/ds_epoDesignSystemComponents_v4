import React from 'react';
import { IDummyProps } from './types';
import { DataTable } from 'primereact/datatable';
// TODO: commented line because pending check the rollup config for sass files for mfe
import './primereact.scss';
import './theme.scss';
import './styles.scss';
import './icons.scss';
/* import {GlobalStyle} from './globalSytles';
 */
export const View = (props: IDummyProps) => {
	const { value, rootref, ...rest } = props;
	return (
		<div data-epo="epo-data-table" {...{part:"epo-data-table"}} className="epo-data-table">
			{/* <GlobalStyle /> */}
			<DataTable ref={rootref} value={value || []} {...rest}></DataTable>
		</div>
	);
};
