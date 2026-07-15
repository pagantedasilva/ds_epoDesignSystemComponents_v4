import { mergeOverrides } from 'baseui';
import { SelectOverrides, SelectProps } from 'baseui/select';
import React from 'react';
import { StyleObject } from 'styletron-react';
import meta from '../../meta-data.json';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { popOverBodyStyle } from '../Select/styles';
import { TimePickerProps } from './types';
import { ValueContainer } from './components/ValueContainer';
import { SelectArrow } from './components/SelectArrow';
import { timePickerStyles } from './styles';
import { CloseIconComponent, paddingSize } from '../../Utilities/utils/Theming';
import { InputComponent } from './components/InputComponent';
import SelectComponent from 'baseui/select/select-component';
import SingleValue from 'baseui/select/value';
import { usePatchSelectOutsideHandlers } from './hooks/usePatchSelectOutsideHandlers';

/**
 * This helper components resolves the dropdown
 * interaction issues in ShadowDOM environments.
 */
const PatchedSelect = (props: SelectProps) => {
  const selectRef = React.useRef<any>(null);

  usePatchSelectOutsideHandlers(selectRef);

  return <SelectComponent {...props} ref={selectRef} valueComponent={SingleValue} />;
};

const selectOverrides = ({
  css,
  props,
}: {
  css: (a: StyleObject) => string;
  props: TimePickerProps & {
    ref: React.RefObject<HTMLDivElement>;
    setValue: React.Dispatch<React.SetStateAction<Date | null>>;
    controlRef: any;
    setErrorMessage: (value: string) => void;
    errorMessage: string;
  };
}): SelectOverrides => {
  const {
    className,
    popoverProps,
    size,
    tabIndex,
    id,
    disabled,
    maxDropdownHeight,
    positive,
    setValue,
    setErrorMessage,
    errorMessage,
    controlRef,
  } = props;

  const HTMLAttrs = getHTMLAttributes(props);

  const paddings = {
    small: 'var(--epods--space-inset-s)',
    extraSmall: 'var(--epods--space-inset-xs)',
  } as const;

  const {
    dropdownListItemStyles,
    controlContainerStyles,
    dropdownContainerStyles,
    dropdownStyles,
    inputStyles,
    optionContentStyles,
    placeholderStyles,
    rootStyles,
    singleValueStyles,
    valueContainerStyles,
  } = timePickerStyles({
    disabled,
    maxDropdownHeight,
    positive,
    size,
  });

  return {
    Root: {
      style: () => rootStyles,
      props: {
        className,
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        'data-epo': 'epo-dropdown-root',
      },
    },
    ClearIcon: {
      component: ({ onClick }) => {
        const handleClick = (e: Event) => {
          onClick(e);
          setValue(null);
        };

        return (
          <CloseIconComponent
            size="default"
            placement="left"
            tooltipContent="Clear"
            aria-label="Clear"
            onClick={handleClick}
          />
        );
      },
    },
    ControlContainer: {
      style: ({ $isFocused, $error, $disabled, ...rest }) =>
        controlContainerStyles({ $error, $disabled, $isFocused, ...rest }),
      props: {
        ref: props.ref,
        'data-epo': `epo-dropdown-${meta.version}`,
        part: `epo-dropdown-${meta.version}`,
      },
    },
    ValueContainer: {
      style: () => valueContainerStyles,
      component: ({ $disabled, $size, children, ref }) => (
        <ValueContainer disabled={$disabled} size={$size} css={css} ref={ref}>
          {children}
        </ValueContainer>
      ),
    },
    SingleValue: { style: singleValueStyles },
    Input: {
      component: InputComponent,
      style: () => inputStyles,
      props: {
        id: id,
        ...getFormCustomProps(props),
        ...HTMLAttrs.ariaProps,
        autoComplete: 'off',
        tabIndex: tabIndex || 0,
        'data-epo': 'epo-dropdown-input',
        controlRef,
        errorMessage,
        setErrorMessage,
      },
    },
    Placeholder: {
      style: () => placeholderStyles,
    },
    IconsContainer: { style: { paddingRight: paddings.small } },
    SelectArrow: {
      component: ({ $disabled, $isOpen, ref }) => (
        <SelectArrow disabled={$disabled} isOpen={$isOpen} css={css} ref={ref} />
      ),
    },
    Popover: {
      props: {
        ...popoverProps,
        popperOptions: {
          modifiers: {
            offset: {
              offset: `0,2`,
            },
          },
        },
        overrides: mergeOverrides(
          {
            Body: {
              style: () => ({
                ...popOverBodyStyle(),
                ...paddingSize(paddings.small, paddings.extraSmall, paddings.small, paddings.extraSmall),

                // Match the Popover width to the input width.
                ...(props.ref?.current && {
                  width: `${props.ref.current.offsetWidth}px`,
                  boxSizing: 'border-box',
                }),
              }),
              props: {
                'data-epo': `epo-dropdown-${meta.version}`,
                part: `epo-dropdown-${meta.version}`,
              },
            },
          },
          popoverProps?.overrides
        ),
      },
    },
    Dropdown: {
      style: () => dropdownStyles,
    },
    DropdownContainer: {
      style: () => dropdownContainerStyles,
      props: {
        'data-epo': `epo-dropdown-${meta.version}`,
        part: `epo-dropdown-${meta.version}`,
      },
    },
    DropdownListItem: {
      style: ({ children, $isHighlighted }) => {
        const isSelected = children.props.children.props.$selected;

        return dropdownListItemStyles({
          isHovered: $isHighlighted,
          isSelected,
        });
      },
    },
    OptionContent: {
      style: ({ $selected, $isHighlighted, $disabled }) =>
        optionContentStyles({ $disabled, $isHighlighted, $selected, props }),
    },
    InputContainer: { style: { marginLeft: 'var(--epods--space-inset-xxs)' } },
  };
};

export const overrides = ({
  timeZoneLabel,
  css,
  props,
  setValue,
  clearable,
  noResultsMsg,
  nullable,
  errorMessage,
  controlRef,
  setErrorMessage,
}) => {
  return {
    Select: {
      component: PatchedSelect,
      props: {
        noResultsMsg,
        controlRef,
        clearable,
        backspaceRemoves: Boolean(clearable && nullable),
        backspaceClearsInputValue: false,
        overrides: selectOverrides({ css, props: { setValue, errorMessage, controlRef, setErrorMessage, ...props } }),
        ...(timeZoneLabel && {
          getValueLabel: ({ option }: { option: { label?: React.ReactNode } }) =>
            option?.label && typeof option.label === 'string' ? `${option.label} (${timeZoneLabel})` : option?.label,
        }),
      } as SelectProps,
    },
  };
};
