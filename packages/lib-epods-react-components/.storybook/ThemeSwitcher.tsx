import React, { useState } from 'react';
import { Button } from '../src/Components/Button';

export const ThemeSwitcher = ({ children }: any) => {
	const [value, setValue] = useState(false);

	React.useEffect(() => {
		const rootElement = document.querySelector('#root');
		const docRootElement = document.querySelector('.docs-story');
		const rootClasses = rootElement.getAttribute('class');
		const docRootClasses = docRootElement ? docRootElement.getAttribute('class') : null;

		let themeClass;
		if (rootClasses === null || value === false) {
			themeClass = 'light';
		} else {
			const classesWithSwitchedThemeValue = rootClasses.includes('light')
				? rootClasses.replace('light', 'dark')
				: rootClasses.replace('dark', 'light');
			themeClass = classesWithSwitchedThemeValue;
		}

		let themedocClass;
		if (docRootClasses === null || value === false) {
			themedocClass = ' docs-story light';
		} else {
			const classesWithSwitchedThemeValue = docRootClasses.includes('light')
				? docRootClasses.replace('light', 'dark')
				: docRootClasses.replace('dark', 'light');
			themedocClass = classesWithSwitchedThemeValue;
		}

		rootElement && rootElement.setAttribute('class', themeClass);
		docRootElement && docRootElement.setAttribute('class', themedocClass);
	});

	const handleChange = (newStatus: boolean) => {
		setValue(newStatus);
	};

	return (
		<div className={'p-m bg-body text-body position-relative'} style={{ height: '100%', padding: '16px 16px 48px !important' }}>
			<div className="float-right position-absolute" style={{ top: '24px', right: '24px', zIndex: 999999999999 }}>
				<Button
					aria-label="theme switcher"
					theme="secondary"
					//shape="pill"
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
