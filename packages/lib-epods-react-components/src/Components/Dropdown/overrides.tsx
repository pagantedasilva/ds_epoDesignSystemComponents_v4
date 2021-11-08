import React from 'react';
import { StyledDropdown } from 'baseui/select';
import {
	dropdownStatusStyle,
	valueContainerPaddingStyles,
	valueContainerInputBadge,
	optionContentStyle,
	inputSizesStyle,
	inputPresetMultiStyle,
	rootStyle,
	popOverBodyStyle,
	multiSumaryDropdown,
	tagOverrideDropdown,
} from './styles';
import { MIcon } from '../Icon';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { CloseIcon, marginSize, paddingSize } from '../../Utilities/utils/Theming';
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

export const overrides = (
	props: any,
	isExpanded: boolean,
	positive: boolean,
	icon: string,
	css: any,
	ref: any,
	selectRef: any,
) => {
	const HTMLAttrs = getHTMLAttributes(props);

	console.log('props', props);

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
					...inputPresetMultiStyle(props),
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
				};
			},
		},
		ValueContainer: {
			style: ({ $theme }: any) => {
				return {
					cursor: props.preset === 'multi' ? 'pointer' : undefined,
					...(valueContainerInputBadge(props) as any),
					...(valueContainerPaddingStyles($theme, props) as any), // left paddings
					color: 'var(--epods--dropdrown-text-color)',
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
						height: '1.8rem',
						lineHeight: 'var(--epods--font-size-p)',
					})}
				>
					<MIcon
						icon={isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
						color={
							props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
						}
						size="small"
					/>{' '}
					{/* grey 950 */}
				</span>
			),
		},
		/* CLOSE ICON */
		// ClearIcon: {
		// 	// style: ({ $isFocused }: any) => {
		// 	// 	return {
		// 	// 		...(clearIconStyle() as any),
		// 	// 		//display: $isFocused ? 'inherit' : 'none',
		// 	// 	};
		// 	// },
		// 	props: { tabIndex: 0 },
		// },

		/**
		 * Do not delete this part - Close icon doesn't work when you press on enter
		 */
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
				// const onKeyPress = (event: any) => {
				// 	if (props.clearable) {
				// 		selectRef.current.popValue();
				// 	}
				// };

				// return (
				// 	<span
				// 		className={css({
				// 			pointerEvents: 'none',
				// 			display: 'block',
				// 			height: '1.8rem',
				// 			lineHeight: 'var(--epods--font-size-p)',
				// 		})}
				// 		onKeyDown={onKeyPress}
				// 	>
				// 		<CloseIcon {...args} />
				// 	</span>
				// );
				return <CloseIcon {...args} />;
			},
		},
		IconsContainer: {
			style: () => {
				return {
					paddingRight: props.iconAfter ? '0' : '1.2rem', // Trick to hide the original icon
				};
			},
		},
		/* ICON AND SEARCH ICON */
		SearchIcon: {
			component: () => {
				const _iconSize =
					props.size == 'large'
						? 'var(--epods--dropdown-large-icon-size)'
						: 'var(--epods--dropdown-default-icon-size)';
				return <MIcon icon={icon} size={_iconSize} color={'var(--epods--color-text-primary)'} />;
			},
		},
		/* DROPDOWN */

		Popover: {
			props: {
				...props.PopoverProps,
				mountNode: ref.current,
				overrides: {
					Body: {
						style: () => {
							return {
								...popOverBodyStyle(),
								backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
							};
						},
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
			style: ({ $selected, $isHighlighted, $theme }: any) => {
				return { ...(optionContentStyle($theme, $selected, $isHighlighted, props) as any) };
			},
		},
		DropdownListItem: {
			style: ({ $selected, $isHighlighted, $theme }: any) => {
				return {
					...marginSize('0', '0', '0', '0'),
					...paddingSize('0', '0', '0', '0'),
					fontSize: 'var(--epods--font-size-p)',
					backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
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
					backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
					...props.DropdownContainerStyle,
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
