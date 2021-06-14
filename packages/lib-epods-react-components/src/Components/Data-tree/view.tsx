import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { IDummyProps } from './types';
// TODO: commented lines because pending check the rollup config for sass files for mfe
import './theme.scss';
import './primereact.scss';
import './styles.scss';
import './icons.scss';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { rootref, ...rest } = props;
	return (
		<div data-epo="epo-table" {...{part:"epo-table"}} className="epo-table">
			<TreeTable ref={rootref} {...rest}></TreeTable>
		</div>
	);
});
