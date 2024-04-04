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
import { marginSize, paddingSize, CloseIconComponent } from '../../Utilities/utils/Theming';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import meta from '../../meta-data.json';

const getOverrideDropdownElement = (props) => {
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

export const overrides = (props, isExpanded: boolean, positive: boolean, icon: string, css, ref, selectRef) => {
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
			style: ({ $isFocused, $error, $theme, $disabled }) => {
				return {
					...dropdownStatusStyle($error, positive, $isFocused, $disabled, $theme, props.readOnly),
					...props.ControlContainerStyle,
					cursor: 'pointer',
				};
			},
			props: { 'data-epo': `epo-dropdown-${meta.version}`, part: `epo-dropdown-${meta.version}` },
		},
		/* SPACING */
		SingleValue: {
			style: () => {
				return { ...inputSizesStyle(props) };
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
				...props.InputProps,
				...HTMLAttrs.ariaProps,
				autoComplete: 'off',
				readOnly: props.multi && props.searchable,
				tabIndex: props.tabIndex ?? 0,
				'data-epo': 'epo-dropdown-input',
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
			props: {
				'data-epo': 'epo-dropdown-placeholder',
			},
		},
		ValueContainer: {
			style: {
				cursor: props.preset === 'multi' ? 'pointer' : undefined,
				...valueContainerInputBadge(props),
				...valueContainerPaddingStyles(props), // left paddings
				color: 'var(--epods--color-text-primary)',
			},
			props: {
				'data-epo': 'epo-dropdown-value-container',
				onClick: (e) => {
					if (e.detail === 2) {
						e.preventDefault();
						e.stopPropagation();
					}
					if (props.preset === 'multi') {
						e.preventDefault();
						e.stopPropagation();
						e.target.closest('[part="epo-dropdown-30x"]').click();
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
						display: 'block',
						height: '18px',
						lineHeight: 'var(--epods--font-size-p)',
						marginLeft: 'var(--epods--dropdown-action-icon-spacing)',
					})}
				>
					<MIcon
						icon={isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
						color={
							props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
						}
						size="small"
					/>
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
			}) => {
				const onKeyPress = (e) => {
					e.target?.click();
					selectRef.current.focus();
				};

				return (
					<CloseIconComponent
						style={{
							display: 'block',
							height: '18px',
							lineHeight: 'var(--epods--font-size-p)',
							marginLeft: 'var(--epods--dropdown-action-icon-spacing)',
						}}
						onKeyPress={onKeyPress}
						placement="bottom"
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
					paddingRight: props.iconAfter ? '0' : 'var(--epods--space-inset-s)', // Trick to hide the original icon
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
			style: ({ $selected, $isHighlighted, $disabled }) => {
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
		MultiValue: {
			...tagOverrideDropdown(props),
		},
		/* CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS */
		InputContainer: {
			...multiSumaryDropdown(props, css),
		},
		/* INPUT AND VALUES */
		LoadingIndicator: {},
	};
};
