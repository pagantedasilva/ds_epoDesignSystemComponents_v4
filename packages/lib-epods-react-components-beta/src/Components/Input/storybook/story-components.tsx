import React, { useState, useEffect } from 'react';
import { Input } from '..';
import { Button } from '../../Button';
import { IInputPropTypes } from '../doc';

export const Demo = () => {
	const [value, setValue] = useState('Init value');

	return (
		<div style={{padding: '16px'}}>
			<Input
				placeholder="Placeholder"
				clearable
				value={value}
				aria-label="Real label"
				onChange={(e: any) => setValue(e.target.value)}
				iconBefore="search"
			/>
			<br />
			<p>
				<b>Value: </b> {value}
			</p>
			<Button onClick={() => setValue('Value changed!')}>Change value from external event</Button>
		</div>
	);
};
