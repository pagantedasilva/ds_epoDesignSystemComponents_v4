import React, { useState } from 'react';

import {
	CorporateHeaderStandardProps,
	CorporateHeaderSearchDropdownProps,
	CorporateHeaderSearchDropdownOptionProps,
} from 'src/Components/CorporateHeader/types';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

const dropdownStyles = {
	height: '100%',
	border: 'none',
	backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
	':after': {
		padding: '20px',
	},
};

export const CorporateHeaderSearchDropdownOption: React.FC<CorporateHeaderSearchDropdownOptionProps> = props => {
	const { children, value, key } = props;
	const childValue = children != null ? children.toString() : '';
	return (
		<option key={key} value={value || childValue}>
			{children}
		</option>
	);
};

export const CorporateHeaderSearchDropdown: React.FC<CorporateHeaderSearchDropdownProps> = props => {
	const { onSelect, children } = props;
	const [css] = useStyletron();
	const [selectedValue, setSelectedValue] = useState<string>('');

	const DropdownOptions = React.Children.map(children, child => {
		if (
			React.isValidElement<CorporateHeaderSearchDropdownOptionProps>(child) &&
			child.type === CorporateHeaderSearchDropdownOption
		) {
			return child;
		}
		return null;
	});

	const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
		const value = event.target.value;
		setSelectedValue(value);
		onSelect?.(value);
	};

	return (
		<select className={css({ ...dropdownStyles })} value={selectedValue} onChange={handleChange}>
			{/* {options.map(option => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))} */}
			{DropdownOptions}
			<option value={'1'}>Option 1</option>
			<option value={'2'}>Option 2</option>
		</select>
	);
};
