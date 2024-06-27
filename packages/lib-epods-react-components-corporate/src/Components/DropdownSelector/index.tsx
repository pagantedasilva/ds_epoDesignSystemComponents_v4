import { Select, Value } from 'baseui/select';
import React, { useEffect } from 'react';
import { OptionLabel } from './sub/label';
import { overrides } from './overrides';
import { DropdownSelectorProps, DropdownSelectorOptionProps, OptionValueProps } from './types';
import { OptionValue } from './sub/value';

export const DropdownSelectorOption: React.FC<DropdownSelectorOptionProps> = props => {
	return <div></div>;
};

type OptionObject = { label: string; id: string };

export const DropdownSelector: React.FC<DropdownSelectorProps> = props => {
	const { onSelect, children, variant = 'main', insetFocus = false } = props;
	const [selectedValue, setSelectedValue] = React.useState<Value>();
	const [options, setOptions] = React.useState<OptionObject[]>([]);

	useEffect(() => {
		const dropdownOptions = getDropdownOptions();
		setOptions(dropdownOptions);
		const selectedOption = dropdownOptions.find(option => option.defaultSelected);
		if (selectedOption) {
			setSelectedValue([selectedOption]);
		} else if (dropdownOptions.length > 0) {
			setSelectedValue([dropdownOptions[0]]);
		}
	}, [children]);

	const getOptionsObject = (
		child: React.ReactElement<DropdownSelectorOptionProps>,
	): { label: string; id: string; closedDisplayValue?: string; defaultSelected?: boolean } => {
		const { value, children, closedDisplayValue, defaultSelected } = child.props;

		const childValue = children != null ? children.toString() : '';

		return {
			label: childValue,
			id: value || childValue,
			closedDisplayValue: closedDisplayValue || childValue,
			defaultSelected: defaultSelected,
		};
	};

	const getDropdownOptions = () => {
		const dropdownOptions: { label: string; id: string; defaultSelected?: boolean }[] = [];
		React.Children.forEach(children, child => {
			if (React.isValidElement<DropdownSelectorOptionProps>(child) && child.type === DropdownSelectorOption) {
				const optionObject = getOptionsObject(child);
				if (optionObject.id) {
					dropdownOptions.push(optionObject);
				}
			}
		});
		return dropdownOptions;
	};

	const getOptionLabel = options => {
		const { option, optionState } = options;
		return <OptionLabel option={option} optionState={optionState} />;
	};

	const getValueLabel = selectedOption => {
		return <OptionValue {...selectedOption.option} />;
	};

	return (
		<Select
			options={options}
			value={selectedValue}
			onChange={({ value }) => {
				setSelectedValue(value);
				onSelect?.(value);
			}}
			clearable={false}
			searchable={false}
			getOptionLabel={getOptionLabel}
			getValueLabel={getValueLabel}
			overrides={overrides(variant, insetFocus)}
		/>
	);
};
