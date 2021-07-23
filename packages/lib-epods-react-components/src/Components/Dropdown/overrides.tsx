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
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import KeyboardArrowUpIcon from '@material-ui/icons/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@material-ui/icons/KeyboardArrowDown';
import { useStyletron } from '../../Themes';
import ClearIcon from '@material-ui/icons/Clear';
import SearchIcon from '@material-ui/icons/Search';
import { focusRing } from '../../Themes/base/focusRing';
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

const CloseIcon = ({ style, ...args }: any) => {
	const [css, theme]: any = useStyletron();
	return (
		<ClearIcon
			{...args}
			onKeyPress={args.onClick}
			role="button"
			tabIndex={0}
			style={{
				fontSize: '1.6rem',
				cursor: 'pointer',
				':focus': focusRing,
				width: '2.0rem',
				height: '2.0rem',
			}}
		/>
	);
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
				};
			},
		},
		/* CHEVRON */
		SelectArrow: {
			component: () => (
				<span className={css({ display: 'block', height: '2rem', lineHeight: 'var(--epods--font-size-p)' })}>
					{isExpanded ? (
						<KeyboardArrowUpIcon
							style={{ color: props.disabled ? '#9E9E9E' : '#0B0C0C', fontSize: '2.2rem' }}
						/>
					) : (
						<KeyboardArrowDownIcon
							style={{ color: props.disabled ? '#9E9E9E' : '#0B0C0C', fontSize: '2.2rem' }}
						/>
					)}
					{/* grey 950 */}
				</span>
			),
		},
		/* CLOSE ICON */
		ClearIcon: {
			style: ({ $isFocused }: any) => {
				return {
					...(clearIconStyle() as any),
					//display: $isFocused ? 'inherit' : 'none',
				};
			},
			props: { tabIndex: 0 },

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
			}: any) => <CloseIcon {...args} />,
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
			component: () => (
				<SearchIcon
					style={{ fontSize: '2rem', width: '2rem', height: '2rem', color: '#0B0C0C', fill: '#0B0C0C' }}
				/>
			),
		},
		/* DROPDOWN */

		Popover: {
			props: {
				...props.PopoverProps,
				overrides: {
					Body: {
						style: () => {
							return { ...popOverBodyStyle(), backgroundColor: 'var(--epods--dropdown-panels-color-bg)' };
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
