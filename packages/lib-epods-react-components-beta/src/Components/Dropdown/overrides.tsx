import { Delete } from 'baseui/icon';
import React from 'react';
import { useStyletron } from 'baseui';
import {
	dropdownStatusStyle,
	valueContainerPaddingStyles,
	valueContainerInputBadge,
	optionContentStyle,
	zeroPaddingStyle,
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
import { StyleObject } from 'styletron-react';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const overrides = (props: any, isExpanded: boolean, positive: boolean, icon: string, css: any) => {
	const HTMLAttrs = getHTMLAttributes(props)
    return {
		Root: {
			style: ({ $theme }: any) => {
				return {...rootStyle()};
			},
		},
		/* BORDES AND COLORS */
		ControlContainer: {
			style: ({ $isFocused, $error, $multi, $theme, $disabled, }: any) => {
				return {...dropdownStatusStyle($error, positive, $isFocused, $disabled,$theme, props.readonly) as any }
			},
			props: {'data-epo': 'epo-dropdown'},
		},
		/* SPACING */
		SingleValue: {
			style: () => {
				return { ...inputSizesStyle(props) }
			}
		},
		Input: {
			style: () => {
				return { 
					...inputPresetMultiStyle(props), 
					...inputSizesStyle(props) }
			},
			props: {
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				name: props.name,
				readonly: props.multi && props.searchable ? true : undefined,
				tabIndex: props.tabIndex || 0,
			},
		},
		Placeholder: {
			style: () => {
				const display = props.preset == "multi" ? {display: "none"} : {};
				return { 
					...display,
					...inputSizesStyle(props) 
				}
			}
		},
		ValueContainer: {
			style: ({$theme}: any) => {
				return {
					cursor: props.preset == "multi" ? 'pointer' : undefined,
					...valueContainerInputBadge(props) as any,
					...valueContainerPaddingStyles($theme, props) as any, // left paddings
				}
			}
		},
		/* CHEVRON */
		SelectArrow: {
			component: () => (
				<span className={css({ display: 'block', height: '20px', lineHeight: 'var(--epods--font-size-p)' })}>
					<MIcon icon={
						isExpanded 
						? "keyboard_arrow_up"
						: "keyboard_arrow_down" } 
						color={props.disabled ? "#9E9E9E" : "#0B0C0C"} size="22px" /> {/* grey 950 */}
				</span>
			),
		},
		/* CLOSE ICON */
		ClearIcon: {
			style: () => {
				return {...clearIconStyle() as any};
			},
			props: { tabIndex: 0 },
		},
		IconsContainer: {
			style: () => {return {...closeIconStyle(props) as any};},
		},
		/* ICON AND SEARCH ICON */
		SearchIcon: {
			component: () => (									
				<MIcon
					icon={icon}
					size="18px"
					color={'#0B0C0C'}
				/>
			),
		},
		/* DROPDOWN */							
		Popover: { 
			props: {
				overrides: {
					Body: {style: () => { return {...popOverBodyStyle()}}},
				},
			},
		},
		OptionContent: {
			style: ({ $selected, $isHighlighted, $theme }: any) => {
				return {...optionContentStyle($theme, $selected, $isHighlighted, props) as any};
			},
		},
		DropdownListItem: {
			style: () => { return {...zeroPaddingStyle()};},
		},
		Dropdown: {
			style: () => { return {boxShadow: 'none', ':focus': {outline: '0'}};},
		},
		DropdownContainer: {
			style: () => { return { boxShadow: 'none' }; },
			props: { 'data-epo': 'epo-dropdown' },
		},
		/* TAGS OVERRIDES */
		MultiValue: {
			...tagOverrideDropdown(props),
		},
		/* CONFIGURATION FOR THE MULTI WITH BAGDE: FROM PRESETS */
		InputContainer: {
			...multiSumaryDropdown(props, css),
			...{props: props.searchable ? {}
				: {
					...HTMLAttrs.dataProps,
					...HTMLAttrs.ariaProps,
					name: props.name,
					// TODO check :: readonly: props.multi && props.searchable ? true : undefined,
					tabIndex: props.tabIndex || 0,
				},
			},
		},
		/* INPUT AND VALUES */
		LoadingIndicator: { },
		
	}
}