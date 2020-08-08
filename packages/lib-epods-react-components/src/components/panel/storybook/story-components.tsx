import React, { useState, useEffect } from 'react';
import { DataTable, Button, Column } from '../../..';
import { StatefulPanel, StatefulPanelProps } from 'baseui/accordion';

export const Demo = () => {
	const [cars, setCars] = useState([]);

	const dataCars: any[] = [];

	useEffect(() => {
		setCars(dataCars as []);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	return (
		<div>
			<StatefulPanel
				disabled={false}
				key="1"
				onChange={e => console.log('onChange', e)}
				onClick={e => console.log('onClick', e)}
				onKeyDown={e => console.log('onKeyDown', e)}
				title="Title"
				/* renderPanelContent?: boolean;
                renderAll?: boolean; */
			>
				Hola
			</StatefulPanel>
		</div>
	);
};
