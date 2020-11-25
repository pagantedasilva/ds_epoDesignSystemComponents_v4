import React, { useState, useEffect } from 'react';
import { Input } from '../';
import { IInputPropTypes } from '../doc';

export const Demo = () => {
	const [value, setValue] = useState('Init value');

	return (
		<div>
			<Input
				placeholder="Placeholder"
				clearable
				value={value}
				aria-label="Real label"
				onChange={(e: any) => setValue(e.target.value)}
				iconAfter="search"
			/>
			<br />
			<Input
				placeholder="Placeholder"
				value={value}
				aria-label="Real label"
				onChange={(e: any) => setValue(e.target.value)}
				iconAfter="search"
			/>
			<br />
			<Input
				placeholder="Placeholder"
				clearable
				value={value}
				aria-label="Real label"
				onChange={(e: any) => setValue(e.target.value)}
			/>
			<br />
			<p>
				<b>Value: </b> {value}
			</p>
		</div>
	);
};
