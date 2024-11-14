import { Select } from 'baseui/select';
import React, { useEffect } from 'react';
import { overrides } from './overrides';
import { OptionLabel } from './sub/label';
import { OptionValue } from './sub/value';
import { DropdownSelectorOptionProps, DropdownSelectorProps, DropdownSelectorOptionObject } from './types';

export const DropdownSelectorOption: React.FC<DropdownSelectorOptionProps> = (props) => {
  return <div></div>;
};

export const DropdownSelector: React.FC<DropdownSelectorProps> = (props) => {
  const {
    onSelect,
    children,
    variant = 'main',
    insetFocus = false,
    testId,
    value = [] as DropdownSelectorOptionObject[],
    placeholder,
  } = props;
  const [options, setOptions] = React.useState<DropdownSelectorOptionObject[]>([]);

  useEffect(() => {
    const dropdownOptions = getDropdownOptions();
    setOptions(dropdownOptions);
    if (dropdownOptions.length > 0 && value.length === 0) {
      const selectedOption = dropdownOptions.find((option) => option.selected);
      selectedOption && onSelect?.([selectedOption]);
    }
  }, [children]);

  const onChangeHandler = (value: DropdownSelectorOptionObject[]) => {
    onSelect?.(value);
  };

  const getOptionsObject = (child: React.ReactElement<DropdownSelectorOptionProps>): DropdownSelectorOptionObject => {
    const { value, children, closedDisplayValue, selected } = child.props;

    const childValue = children != null ? children.toString() : '';

    return {
      label: childValue,
      id: value || childValue,
      closedDisplayValue: closedDisplayValue || childValue,
      selected: selected,
    };
  };

  const getDropdownOptions = () => {
    const dropdownOptions: DropdownSelectorOptionObject[] = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<DropdownSelectorOptionProps>(child) && child.type === DropdownSelectorOption) {
        const DropdownSelectorOptionObject = getOptionsObject(child);
        if (DropdownSelectorOptionObject.id) {
          dropdownOptions.push(DropdownSelectorOptionObject);
        }
      }
    });
    return dropdownOptions;
  };

  const getOptionLabel = (options) => {
    const { option, optionState } = options;
    return <OptionLabel option={option} optionState={optionState} />;
  };

  const getValueLabel = (selectedOption) => {
    return <OptionValue {...selectedOption.option} />;
  };

  return (
    <div data-testid={testId}>
      <Select
        options={options}
        value={value}
        onChange={({ value }) => {
          onChangeHandler(value as DropdownSelectorOptionObject[]);
        }}
        clearable={false}
        searchable={false}
        getOptionLabel={getOptionLabel}
        getValueLabel={getValueLabel}
        overrides={overrides(variant, insetFocus )}
        placeholder={placeholder}
      />
    </div>
  );
};
