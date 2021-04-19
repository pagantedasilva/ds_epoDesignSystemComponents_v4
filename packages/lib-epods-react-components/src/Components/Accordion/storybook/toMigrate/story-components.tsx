import React, { useState, useEffect } from 'react';
import { Accordion } from '../..';
import { Panel } from '../../../Panel';

export const Demo = () => {
	return (
		<div style={{ width: '40rem', marginLeft: '4rem' }}>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)}>
				<Panel title="Panel 1">Content 1</Panel>
				<Panel title="Panel 2">Content 2</Panel>
				<Panel title="Panel 3">Content 3</Panel>
			</Accordion>
		</div>
	);
};
