import React, { useState, useEffect } from 'react';

import {
	CorporateHeaderStandardProps,
	CorporateHeaderSearchDropdownProps,
	CorporateHeaderSearchDropdownOptionProps,
} from 'src/Components/CorporateHeader/types';
import { Select, Value } from 'baseui/select';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { focusElementStyles, insetFocusElementStyles, rootWrapperStyles } from '../../../styles';

const rootStyles = {
	height: '100%',
	width: 'auto',
	maxWidth: '33%',
};

const containerStyles = {
	borderTopWidth: '0',
	borderRightWidth: '0',
	borderBottomWidth: '0',
	borderLeftWidth: '0',
	backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
	height: '100%',
	...insetFocusElementStyles,
};

const selectedTextStyles = {
	lineHeight: 'var(--epods--line-height-c5s)',
};

const selectedContainerStyles = {
	fontFamily: 'var(--epods--font-base-semibold)',
	fontSize: 'var(--epods--font-size-c5s)',
	lineHeight: 'var(--epods--line-height-c5s)',
	paddingTop: '8px',
	paddingRight: '0px',
	paddingBottom: '8px',
	paddingLeft: '14px',
};

export const CorporateHeaderSearchDropdownOption: React.FC<CorporateHeaderSearchDropdownOptionProps> = props => {
	const { children, value, key } = props;
	const childValue = children != null ? children.toString() : '';
	return <option value={value || childValue}>{children}</option>;
};

type OptionObject = { label: string; id: string };

export const CorporateHeaderSearchDropdown: React.FC<CorporateHeaderSearchDropdownProps> = props => {
	const { onSelect, children } = props;
	const [css] = useStyletron();
	const [selectedValue, setSelectedValue] = React.useState<Value>();
	const [options, setOptions] = React.useState<OptionObject[]>([]);

	useEffect(() => {
		const options = getDropdownOptions();
		setOptions(options);
		setSelectedValue([options?.[0]] as Value);
	}, []);

	const getOptionsObject = (
		child: React.ReactElement<CorporateHeaderSearchDropdownOptionProps>,
	): { label: string; id: string } => {
		const { value, children } = child.props;

		const childValue = children != null ? children.toString() : '';

		console.log(childValue);
		return {
			label: childValue,
			id: value || childValue,
		};
	};

	const getDropdownOptions = () => {
		const dropdownOptions: { label: string; id: string }[] = [];
		React.Children.forEach(children, child => {
			if (
				React.isValidElement<CorporateHeaderSearchDropdownOptionProps>(child) &&
				child.type === CorporateHeaderSearchDropdownOption
			) {
				dropdownOptions.push(getOptionsObject(child));
			}
		});
		return dropdownOptions;
	};

	return (
		<Select
			options={options}
			value={selectedValue}
			onChange={({ value }) => {
				setSelectedValue(value);
			}}
			clearable={false}
			searchable={false}
			overrides={{
				Root: {
					style: {
						...rootStyles,
					},
				},
				ControlContainer: {
					// style: ({ $isFocused }) => ({
					// 	...containerStyles($isFocused),
					// }),
					style: {
						...containerStyles,
					},
				},
				SingleValue: {
					style: {
						...selectedTextStyles,
					},
				},
				ValueContainer: {
					style: {
						...selectedContainerStyles,
					},
				},
				IconsContainer: {
					style: {
						paddingRight: '8px',
					},
				},
				SelectArrow: {
					component: () => <MIcon icon="keyboard_arrow_down" size="24px" />,
				},
			}}
		></Select>
	);
};
