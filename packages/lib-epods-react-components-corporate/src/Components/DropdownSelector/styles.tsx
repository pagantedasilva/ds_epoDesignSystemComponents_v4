import { StyleObject } from 'src/Themes';

export const focusElementStyles: StyleObject = {
	':focus': {
		outline: 'none',
		boxShadow: '0 0 0 4px #00D3FF66, #00D3FF66 0 0 0 2px',
	},
};

export const insetFocusElementStyles: StyleObject = {
	':focus-within': {
		outline: 'none',
		boxShadow: 'inset 0 0 0 2px #00D3FF66, inset #00D3FF66 0 0 0 4px',
	},
};

export const rootStyles: StyleObject = {
	height: '100%',
	width: 'var(--epods--corporateDropdown-root-width)',
};

export const containerStyles: StyleObject = {
	borderTopWidth: '0',
	borderRightWidth: '0',
	borderBottomWidth: '0',
	borderLeftWidth: '0',
	backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
	height: '100%',
	...insetFocusElementStyles,
};

export const selectedTextStyles: StyleObject = {
	lineHeight: 'var(--epods--line-height-c5s)',
};

export const selectedContainerStyles: StyleObject = {
	fontFamily: 'var(--epods--font-base-semibold)',
	fontSize: 'var(--epods--font-size-c5s)',
	lineHeight: 'var(--epods--line-height-c5s)',
	paddingTop: '8px',
	paddingRight: '0px',
	paddingBottom: '8px',
	paddingLeft: '14px',
};

export const popoverBodyStyles: StyleObject = {
	marginTop: '4px',
	borderBottomLeftRadius: '6px',
	borderBottomRightRadius: '6px',
	borderTopRightRadius: '6px',
	borderTopLeftRadius: '6px',
};
export const popoverInnerStyles: StyleObject = {
	borderBottomLeftRadius: '6px',
	borderBottomRightRadius: '6px',
	borderTopRightRadius: '6px',
	borderTopLeftRadius: '6px',
};

export const dropdownContainerStyles: StyleObject = {
	width: 'var(--epods--corporateDropdown-dropdown-width)',
	paddingTop: '5px',
	paddingBottom: '5px',
	paddingRight: '5px',
	paddingLeft: '5px',
	border: '1px var(--epods--color-corporate-cool-grey-87)',
	borderRadius: '6px',
	gap: '3px',
	display: 'flex',
	flexFlow: 'column',
};

export const dropdownListItemStyles: StyleObject = {
	paddingTop: '12px',
	paddingRight: '16px',
	paddingBottom: '13px',
	paddingLeft: '10px',
	':hover': {
		color: 'black',
	},
};

export const labelWrapperStyles: StyleObject = {
	width: '100%',
	height: '100%',
	display: 'flex',
	gap: '2px',
	alignItems: 'center',
};

export const labelStyles = (isSelected?: boolean, isHighlighted?: boolean): StyleObject => {
	return {
		fontSize: 'var(--epods--font-size-c5s)',
		lineHeight: 'var(--epods--line-height-c5s)',
		...(isSelected && {
			color: 'var(--epods--color-corporate-red)',
		}),
	};
};

export const optionValueStyles: StyleObject = {
	alignContent: 'center',
	overflowWrap: 'normal',
	marginLeft: '2px',
	whiteSpace: 'nowrap',
	textOverflow: 'ellipsis',
	lineHeight: 'var(--epods--line-height-c5s)',
	boxSizing: 'border-box',
	overflow: 'hidden',
	maxWidth: '100%',
	height: '100%',
};
