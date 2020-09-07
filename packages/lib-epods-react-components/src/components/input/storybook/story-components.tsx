import React, { useState, useEffect } from 'react';
import { Input } from '../';
import { IInputPropTypes } from '../doc';

export const Demo = () => {
	const [value, setValue] = useState('Init value');

	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<Input placeholder="Placeholder" value={value} onChange={(e: any) => setValue(e.target.value)} />
			<br />
			<p>
				<b>Value: </b> {value}
			</p>
		</div>
	);
};
