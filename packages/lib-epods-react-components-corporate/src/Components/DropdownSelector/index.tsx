import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { Select } from 'baseui/select';
import { mergeOverrides } from 'baseui';
import React, { useEffect } from 'react';
import { overrides as customOverrides } from './overrides';
import { OptionLabel } from './sub/label';
import { OptionValue } from './sub/value';
import { DropdownSelectorOptionProps, DropdownSelectorProps, DropdownSelectorOptionObject } from './types';
import { PLACEMENT as LIST_PLACEMENT } from 'baseui/popover';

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
    listPlacement = LIST_PLACEMENT.bottomLeft,
    customContainerStyles = {},
    overrides,
    isCommon = false,
  } = props;
  const [options, setOptions] = React.useState<DropdownSelectorOptionObject[]>([]);
  const [css] = useStyletron();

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
    return <OptionLabel option={option} optionState={optionState} isCommon={isCommon} />;
  };

  const getValueLabel = (selectedOption) => {
    return <OptionValue {...selectedOption.option} />;
  };

  return (
    <div data-testid={testId} className={css({ height: '100%' })}>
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
        overrides={
          overrides
            ? mergeOverrides(
                customOverrides(variant, insetFocus, listPlacement, customContainerStyles, isCommon),
                overrides
              )
            : customOverrides(variant, insetFocus, listPlacement, customContainerStyles, isCommon)
        }
        placeholder={placeholder}
      />
    </div>
  );
};

export { LIST_PLACEMENT };
