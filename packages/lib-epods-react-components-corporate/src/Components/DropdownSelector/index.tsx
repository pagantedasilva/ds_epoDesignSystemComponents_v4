import { Select, Value } from 'baseui/select';
import React, { useEffect } from 'react';
import { OptionLabel } from './label';
import { overrides } from './overrides';
import { DropdownSelectorProps, DropdownSelectorOptionProps, OptionValueProps } from './types';
import { OptionValue } from './value';

export const DropdownSelectorOption: React.FC<DropdownSelectorOptionProps> = props => {
	return <></>;
};

type OptionObject = { label: string; id: string };

export const DropdownSelector: React.FC<DropdownSelectorProps> = props => {
	const { onSelect, children } = props;
	const [selectedValue, setSelectedValue] = React.useState<Value>();
	const [options, setOptions] = React.useState<OptionObject[]>([]);

	useEffect(() => {
		const dropdownOptions = getDropdownOptions();
		setOptions(dropdownOptions);
		if (dropdownOptions.length > 0) {
			setSelectedValue([dropdownOptions[0]]);
		}
	}, [children]);

	useEffect(() => {
		onSelect?.(selectedValue);
	}, [selectedValue]);

	const getOptionsObject = (
		child: React.ReactElement<DropdownSelectorOptionProps>,
	): { label: string; id: string; closedDisplayValue?: string } => {
		const { value, children, closedDisplayValue } = child.props;

		const childValue = children != null ? children.toString() : '';

		return {
			label: childValue,
			id: value || childValue,
			closedDisplayValue: closedDisplayValue || childValue,
		};
	};

	const getDropdownOptions = () => {
		const dropdownOptions: { label: string; id: string }[] = [];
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
			}}
			clearable={false}
			searchable={false}
			getOptionLabel={getOptionLabel}
			getValueLabel={getValueLabel}
			overrides={overrides}
		/>
	);
};
