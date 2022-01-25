import React, { useState } from 'react';
import { Button } from '../src/Components/Button';

export const ThemeSwitcher = ({ children }: any) => {
	const [value, setValue] = useState(false);

	React.useEffect(() => {
		const rootElement = document.querySelector('#root');
		const rootClasses = rootElement.getAttribute('class');

		let themeClass;
		if (rootClasses === null || value === false) {
			themeClass = 'light';
		} else {
			const classesWithSwitchedThemeValue = rootClasses.includes('light')
				? rootClasses.replace('light', 'dark')
				: rootClasses.replace('dark', 'light');
			themeClass = classesWithSwitchedThemeValue;
		}

		document.querySelector('#root').setAttribute('class', themeClass);
	});

	const handleChange = (newStatus: boolean) => {
		setValue(newStatus);
	};

	return (
		<div className={'p-m bg-body text-body'} style={{height: '100%', padding: '16px !important'}}>
			<div className="float-right">
				<Button
					aria-label="theme switcher"
					theme="toggle-phantom"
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
