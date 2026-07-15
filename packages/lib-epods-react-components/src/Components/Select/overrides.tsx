import { SelectOverrides, StyledDropdown } from 'baseui/select';
import React from 'react';
import { StyleObject } from 'styletron-react';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { CloseIconComponent, CloseIconComponentProps, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';
import { MIcon } from '../Icon';
import {
  dropdownStatusStyle,
  inputPresetMultiStyle,
  inputSizesStyle,
  multiSumaryDropdown,
  optionContentStyle,
  popOverBodyStyle,
  rootStyle,
  tagOverrideDropdown,
  valueContainerInputBadge,
  valueContainerPaddingStyles,
} from './styles';
import { IDummyProps } from './types';

const getOverrideDropdownElement = (props: IDummyProps) => {
  return React.forwardRef<any, any>((p, ref) => {
    const { dropdownTopElement = null, dropdownBottomElement = null, selectTopElement, selectBottomElement } = props;

    const topElement = selectTopElement ?? dropdownTopElement;
    const bottomElement = selectBottomElement ?? dropdownBottomElement;

    return (
      <>
        {topElement}
        <StyledDropdown {...p} ref={ref} />
        {bottomElement}
      </>
    );
  });
};

export const overrides = (
  props: IDummyProps,
  isExpanded: boolean,
  positive: boolean,
  icon: string,
  css: (a: StyleObject) => string,
  ref: any,
  selectRef: any
): SelectOverrides => {
  const HTMLAttrs = getHTMLAttributes(props);

  return {
    Root: {
      style: () => {
        return { ...rootStyle() };
      },
      props: {
        className: props.className,
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        'data-epo': 'epo-dropdown-root',
        'data-testid': 'epo-dropdown',
      },
    },
    /* BORDES AND COLORS */
    ControlContainer: {
      style: ({ $isFocused, $error, $disabled }: { $isFocused: boolean; $error: boolean; $disabled: boolean }) => {
        return {
          ...dropdownStatusStyle($error, positive, $isFocused, $disabled, !!props.readOnly),
          ...props.ControlContainerStyle,
          cursor: 'pointer',
        };
      },
      props: { 'data-epo': `epo-dropdown-${meta.version}`, part: `epo-dropdown-${meta.version}` },
    },
    /* SPACING */
    SingleValue: {
      style: () => {
        return {
          height: 'auto',
        };
      },
      props: {
        'data-epo': 'epo-dropdown-single-value',
        'data-testid': 'epo-dropdown-single-value',
      },
    },
    Input: {
      style: () => {
        return {
          ...inputPresetMultiStyle(props),
          ...inputSizesStyle(props),
        };
      },
      props: {
        ...getFormCustomProps(props),
        ...HTMLAttrs.ariaProps,
        autoComplete: 'off',
        readOnly: props.multi && props.searchable ? true : undefined,
        tabIndex: props.tabIndex || 0,
        'data-epo': 'epo-dropdown-input',
      },
    },
    Placeholder: {
      style: () => {
        const display = props.preset === 'multi' ? { display: 'none' } : {};
        return {
          ...display,
          ...inputSizesStyle(props),
          color: props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-secondary)',
        };
      },
      props: {
        'data-epo': 'epo-dropdown-placeholder',
      },
    },
    ValueContainer: {
      style: () => {
        return {
          cursor: props.preset === 'multi' ? 'pointer' : undefined,
          ...valueContainerInputBadge(props),
          ...valueContainerPaddingStyles(props), // left paddings
          color: 'var(--epods--color-text-primary)',
          fontSize: {
            compact: 'var(--epods--dropdown-compact-font-size)',
            large: 'var(--epods--dropdown-large-font-size)',
            mini: 'var(--epods--dropdown-mini-font-size)',
            default: 'var(--epods--dropdown-default-font-size)',
          }[props.size || 'default'],
        };
      },
      props: {
        'data-epo': 'epo-dropdown-value-container',
        onClick: (e: any) => {
          if (e.detail === 2) {
            e.preventDefault();
            e.stopPropagation();
          }
          if (props.preset === 'multi') {
            e.preventDefault();
            e.stopPropagation();
            e.target.closest(`[part="epo-dropdown-${meta.version}"]`).click();
            return false;
          }
        },
      },
    },
    /* CHEVRON */
    SelectArrow: {
      component: () => (
        <span
          data-epo="epo-dropdown-select-arrow"
          className={css({
            pointerEvents: 'none',
            display: 'var(--epods--dropdown-action-icon-display)',
            height: 'var(--epods--dropdown-action-icon-height)',
            lineHeight: 'var(--epods--dropdown-action-icon-line-height)',
            marginLeft: 'var(--epods--dropdown-action-icon-spacing)',
          })}
        >
          <MIcon
            icon={isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
            color={props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'}
            size="small"
          />{' '}
        </span>
      ),
    },
    // Clear icon
    ClearIcon: {
      component: ({
        $isFocused,
        $isFocusVisible,
        $disabled,
        $size,
        $error,
        $positive,
        $required,
        $adjoined,
        ...args
      }: {
        $isFocused: boolean;
        $isFocusVisible: boolean;
        $disabled: boolean;
        $size: string;
        $error: boolean;
        $positive: boolean;
        $required: boolean;
        $adjoined: boolean;
        args: CloseIconComponentProps;
      }) => {
        const onKeyPress = (e: any) => {
          e.target?.click();
          selectRef.current.focus();
        };

        return (
          <CloseIconComponent
            style={{
              display: 'flex',
              alignItems: 'center',
              height: '18px',
              lineHeight: 'var(--epods--font-size-p)',
              marginLeft: 'var(--epods--dropdown-action-icon-spacing)',
            }}
            onKeyPress={onKeyPress}
            placement="left"
            {...args}
            tooltipContent="Clear"
            aria-label="Clear"
            disableClearTooltip={props.disableClearTooltip}
          />
        );
      },
    },
    IconsContainer: {
      style: () => {
        return {
          paddingRight: 'var(--epods--space-inset-s)', // Trick to hide the original icon
        };
      },
      props: {
        'data-epo': 'epo-dropdown-icons-container',
        'data-testid': 'epo-dropdown-icons-container',
      },
    },
    /* ICON AND SEARCH ICON */
    SearchIcon: {
      component: () => {
        const _iconSize =
          props.size === 'large'
            ? 'var(--epods--dropdown-large-icon-size)'
            : 'var(--epods--dropdown-default-icon-size)';
        return (
          <MIcon
            icon={icon}
            size={_iconSize}
            color={'var(--epods--color-text-primary)'}
            data-epo="epo-dropdown-search-icon"
          />
        );
      },
    },
    /* DROPDOWN */

    Popover: {
      props: {
        ...props.PopoverProps,
        mountNode: ref.current,
        'data-epo': 'epo-dropdown-popover',
        overrides: {
          Body: {
            style: () => ({
              ...popOverBodyStyle(),
            }),
            props: {
              ...props.PopoverBodyProps,
              'data-epo': `epo-dropdown-${meta.version}`,
              part: `epo-dropdown-${meta.version}`,
            },
          },
        },
      },
    },
    OptionContent: {
      style: ({
        $selected,
        $isHighlighted,
        $disabled,
      }: {
        $selected: boolean;
        $isHighlighted: boolean;
        $disabled: boolean;
      }) => {
        return {
          ...optionContentStyle($selected, $isHighlighted, props),
          cursor: $disabled ? 'default' : 'pointer',
        };
      },
      props: {
        'data-epo': 'epo-dropdown-option-content',
      },
    },
    DropdownListItem: {
      style: () => {
        return {
          ...marginSize('0', '0', '0', '0'),
          ...paddingSize('0', '0', '0', '0'),
          fontSize: 'var(--epods--font-size-p)',
          backgroundColor: 'var(--epods--color-bg-third-elevation)',
        };
      },
    },
    Dropdown: {
      style: () => {
        const { DropdownStyle, selectStylesOverrides } = props;

        const dropdownStyle = selectStylesOverrides?.Dropdown ?? DropdownStyle;
        return {
          ...paddingSize('0', '0', '0', '0'),
          boxShadow: 'none',
          ':focus': { outline: '0' },
          ...dropdownStyle,
        };
      },
      ...((props.dropdownTopElement ||
        props.dropdownBottomElement ||
        props.selectTopElement ||
        props.selectBottomElement) && {
        component: getOverrideDropdownElement(props),
      }),
    },
    DropdownContainer: {
      style: () => {
        const { DropdownContainerStyle, selectStylesOverrides } = props;

        const dropdownContainerStyle = selectStylesOverrides?.DropdownContainer ?? DropdownContainerStyle;
        return {
          boxShadow: 'none',
          backgroundColor: 'var(--epods--color-bg-third-elevation)',
          ...dropdownContainerStyle,
        };
      },
      props: { 'data-epo': `epo-dropdown-${meta.version}`, part: `epo-dropdown-${meta.version}` },
    },
    /* TAGS OVERRIDES */
    MultiValue: {
      ...tagOverrideDropdown(props),
    },
    /* CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS */
    InputContainer: {
      ...multiSumaryDropdown(props, css),
      props: {
        role: 'listbox',
        ...(!props.preset || props.preset !== 'multi'
          ? {
              'aria-label': `Selected ${props.value?.[0]?.label ?? ''}.`,
            }
          : {}),
      },
      style: {
        // This fixes slight input movement in editing mode.
        marginLeft: 'var(--epods--space-inset-xxs)',
      },
    },
  };
};
