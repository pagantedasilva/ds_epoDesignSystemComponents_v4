import React from 'react';
import { StyledDropdown } from 'baseui/select';
import {
  dropdownStatusStyle,
  valueContainerPaddingStyles,
  optionContentStyle,
  inputSizesStyle,
  rootStyle,
  popOverBodyStyle,
} from './styles';
import { MIcon } from '../Icon';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { marginSize, paddingSize, CloseIconComponent } from '../../Utilities/utils/Theming';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import * as meta from '../../meta-data.json';

const getOverrideDropdownElement = (props: any) => {
  return React.forwardRef<any, any>((p, ref) => {
    const { dropdownTopElement = null, dropdownBottomElement = null } = props;
    return (
      <>
        {dropdownTopElement}
        <StyledDropdown {...p} ref={ref} />
        {dropdownBottomElement}
      </>
    );
  });
};

export const overrides = (props: any, isExpanded: boolean, positive: boolean, icon: string, css: any) => {
  const HTMLAttrs = getHTMLAttributes(props);

  return {
    Root: {
      style: ({ $theme }: any) => {
        return { ...rootStyle() };
      },
      props: {
        className: props.className,
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
      },
    },
    /* BORDES AND COLORS */
    ControlContainer: {
      style: ({ $isFocused, $error, $multi, $theme, $disabled }: any) => {
        return {
          ...(dropdownStatusStyle($error, positive, $isFocused, $disabled, $theme, props.readOnly) as any),
          ...props.ControlContainerStyle,
        };
      },
      props: { 'data-epo': `epo-dropdown-${meta.version}`, part: `epo-dropdown-${meta.version}` },
    },
    /* SPACING */
    SingleValue: {
      style: () => {
        return { ...inputSizesStyle(props) };
      },
    },
    Input: {
      style: () => {
        return {
          ...inputSizesStyle(props),
        };
      },
      props: {
        ...getFormCustomProps(props),
        ...props.InputProps,
        ...HTMLAttrs.ariaProps,
        autoComplete: 'off',
        readOnly: props.multi && props.searchable ? true : undefined,
        tabIndex: props.tabIndex || 0,
      },
    },
    Placeholder: {
      style: () => {
        const display = props.preset === 'multi' ? { display: 'none' } : {};
        return {
          ...display,
          ...inputSizesStyle(props),
          color: 'var(--epods--color-text-secondary)',
        };
      },
    },
    ValueContainer: {
      style: ({ $theme }: any) => {
        return {
          cursor: props.preset === 'multi' ? 'pointer' : undefined,
          ...(valueContainerPaddingStyles($theme, props) as any), // left paddings
          color: 'var(--epods--color-text-primary)',
        };
      },
    },
    /* CHEVRON */
    SelectArrow: {
      component: () => (
        <span
          className={css({
            pointerEvents: 'none',
            display: 'block',
            height: '18px',
            lineHeight: 'var(--epods--font-size-p)',
          })}
        >
          <MIcon
            icon={isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
            color={props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'}
            size="small"
          />{' '}
          {/* grey 950 */}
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
      }: any) => {
        /* const onKeyPress = (e: any) => {
					e.target?.click();
				};
 */
        return (
          <CloseIconComponent
            style={{
              display: 'block',
              height: '18px',
              lineHeight: 'var(--epods--font-size-p)',
            }}
            placement="left"
            {...args}
            aria-label={undefined}
            tooltipContent="Clear"
          />
        );
      },
    },
    IconsContainer: {
      style: () => {
        return {
          paddingRight: props.iconAfter ? '0' : '12px', // Trick to hide the original icon
        };
      },
    },
    /* ICON AND SEARCH ICON */
    SearchIcon: {
      component: () => {
        const _iconSize =
          props.size === 'large'
            ? 'var(--epods--dropdown-large-icon-size)'
            : 'var(--epods--dropdown-default-icon-size)';
        return <MIcon icon={icon} size={_iconSize} color={'var(--epods--color-text-primary)'} />;
      },
    },
    /* DROPDOWN */

    Popover: {
      props: {
        ...props.PopoverProps,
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
            /* component: (bodyProps: any) => {///TODO: test after v3.0
							return (<div style={{
								...popOverBodyStyle(),
							}} {...{
								...props.PopoverBodyProps,
								'data-epo': `epo-dropdown-${meta.version}`,
								part: `epo-dropdown-${meta.version}`,
							}}>
								<div>{props.beforeList}asdf asdf</div>
								<div {...bodyProps}></div>
								<div>{props.afterList}asdf asdf </div>
							</div>)
						} */
          },
        },
      },
    },
    OptionContent: {
      style: ({ $selected, $isHighlighted, $theme }: any) => {
        return { ...(optionContentStyle($theme, $selected, $isHighlighted, props) as any) };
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
        return {
          ...paddingSize('0', '0', '0', '0'),
          boxShadow: 'none',
          ':focus': { outline: '0' },
          ...props.DropdownStyle,
        };
      },
      ...((props.dropdownTopElement || props.dropdownBottomElement) && {
        component: getOverrideDropdownElement(props),
      }),
    },
    DropdownContainer: {
      style: () => {
        return {
          boxShadow: 'none',
          backgroundColor: 'var(--epods--color-bg-third-elevation)',
          ...props.DropdownContainerStyle,
        };
      },
      props: { 'data-epo': `epo-dropdown-${meta.version}`, part: `epo-dropdown-${meta.version}` },
    },
    /* TAGS OVERRIDES */
    MultiValue: {},
    /* CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS */
    InputContainer: {},
    /* INPUT AND VALUES */
    LoadingIndicator: {},
  };
};
