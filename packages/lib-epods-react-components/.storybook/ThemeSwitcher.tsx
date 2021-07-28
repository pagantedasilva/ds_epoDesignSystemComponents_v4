import React, { useState } from 'react';
import { Button } from '../src/Components/Button';

export const ThemeSwitcher = ({ children }: any) => {
	const [value, setValue] = useState(false);

	const handleChange = (newStatus: boolean) => {
		setValue(newStatus);
	};

	return (
		<div className={`p-m ${value ? 'dark' : 'light'}`} style={{ backgroundColor: value ? '#333' : '#f2f2f2' }}>
			<div className="float-right">
				<Button
					theme="minimal"
					className="bg-transparent"
					iconBefore={value ? 'wb_incandescent' : 'wb_sunny'}
					onClick={() => {
						handleChange(!value);
					}}
				/>
			</div>
			<div className="clearfix"></div>
			{children}
		</div>
	);
};
