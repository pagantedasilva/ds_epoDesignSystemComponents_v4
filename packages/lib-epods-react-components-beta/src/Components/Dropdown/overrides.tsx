import React from 'react';
import { StyledDropdown } from 'baseui/select';
import {
  dropdownStatusStyle,
  valueContainerPaddingStyles,
  valueContainerInputBadge,
  optionContentStyle,
  closeIconStyle,
  inputSizesStyle,
  inputPresetMultiStyle,
  rootStyle,
  clearIconStyle,
	popOverBodyStyle,
	multiSumaryDropdown,
	tagOverrideDropdown,
} from './styles';
import { MIcon } from '../Icon';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '../../Utilities/utils/Theming';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';

const getOverrideDropdownElement = (props: any) => {
  return React.forwardRef<any, any>((p, ref) => {
    return (
      <>
        {props.dropdownTopElement || null}
        <StyledDropdown {...p} ref={ref} />
        {props.dropdownBottomElement || null}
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
					...(dropdownStatusStyle($error, positive, $isFocused, $disabled, $theme, props.readonly) as any),
					...props.ControlContainerStyle,
				};
			},
			props: { 'data-epo': 'epo-dropdown' },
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
					...inputPresetMultiStyle(props),
					...inputSizesStyle(props),
				};
			},
			props: {
				...getFormCustomProps(props),
				...props.InputProps,
				...HTMLAttrs.ariaProps,
				readonly: props.multi && props.searchable ? true : undefined,
				tabIndex: props.tabIndex || 0,
			},
		},
		Placeholder: {
			style: () => {
				const display = props.preset == 'multi' ? { display: 'none' } : {};
				return {
					...display,
					...inputSizesStyle(props),
				};
			},
		},
		ValueContainer: {
			style: ({ $theme }: any) => {
				return {
					cursor: props.preset == 'multi' ? 'pointer' : undefined,
					...(valueContainerInputBadge(props) as any),
					...(valueContainerPaddingStyles($theme, props) as any), // left paddings
				};
			},
		},
		/* CHEVRON */
		SelectArrow: {
			component: () => (
				<span className={css({ display: 'block', height: '20px', lineHeight: 'var(--epods--font-size-p)' })}>
					<MIcon
						icon={isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
						color={props.disabled ? '#9E9E9E' : '#0B0C0C'}
						size="22px"
					/>{' '}
					{/* grey 950 */}
				</span>
			),
		},
		/* CLOSE ICON */
		ClearIcon: {
			style: ({ $isFocused }: any) => {
				return {
					...(clearIconStyle() as any),
					display: $isFocused ? 'inherit' : 'none',
				};
			},
			props: { tabIndex: 0 },
		},
		IconsContainer: {
			style: ({ $isFocused }: any) => {
				return {
					...(closeIconStyle(props, $isFocused) as any),
				};
			},
		},
		/* ICON AND SEARCH ICON */
		SearchIcon: {
			component: () => <MIcon icon={icon} size="18px" color={'#0B0C0C'} />,
		},
		/* DROPDOWN */

		Popover: {
			props: {
				...props.PopoverProps,
				overrides: {
					Body: {
						style: () => {
							return { ...popOverBodyStyle() };
						},
						props: {
							...props.PopoverBodyProps,
							'data-epo': 'epo-dropdown',
						},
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
      style: ({ $selected, $isHighlighted, $theme }: any) => {
        return {
          ...marginSize('0', '0', '0', '0'),
          ...paddingSize('0', '0', '0', '0'),
          backgroundColor: 'transparent',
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
      ...(props.dropdownTopElement || props.dropdownBottomElement) && {
        component: getOverrideDropdownElement(props),
      },
    },
    DropdownContainer: {
      style: () => {
        return {
          boxShadow: 'none',
          ...props.DropdownContainerStyle,
        };
      },
      props: { 'data-epo': 'epo-dropdown' },
    },
    /* TAGS OVERRIDES */
		MultiValue: {
			...tagOverrideDropdown(props),
		},
		/* CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS */
		InputContainer: {
			...multiSumaryDropdown(props, css),
			// ...{ TODO: check with Marcus
			// 	props: props.searchable
			// 		? {}
			// 		: {
			// 				...getFormCustomProps(props),
			// 				...props.InputProps,
			// 				...HTMLAttrs.dataProps,
			// 				// TODO check :: readonly: props.multi && props.searchable ? true : undefined,
			// 				tabIndex: props.tabIndex || 0,
			// 		  },
			// },
		},
		/* INPUT AND VALUES */
		LoadingIndicator: {},
	};
};
