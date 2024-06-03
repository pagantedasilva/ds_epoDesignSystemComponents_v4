import { borderRadius, marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const containerStyleBySize = (size) => {
	const containerSizes = {
		'mini': {
			maxWidth: 'var(--epods--file-number-input-container-mini-size)',
		},
		'compact': {
			maxWidth: 'var(--epods--file-number-input-container-compact-size)',
		},
		'default': {
			maxWidth: 'var(--epods--file-number-input-container-default-size)',
		},
	}

	return {
		// borderColor: 'var(--epods--color-border)',
		// borderWidth: '0px',
		// borderStyle: 'solid',
		borderTopLeftRadius: '4px',
		borderTopRightRadius: '4px',
		borderBottomRightRadius: '4px',
		borderBottomLeftRadius: '4px',
		':hover': {
			// borderColor: 'var(--epods--color-border-active)',
			// borderWidth: '1px',
			// borderStyle: 'solid',
		},
		...containerSizes[size]
	}
}

export const popoverStylesBySize = (size) => {
	const popoverSizes = {
		'mini': {
			width: 'var(--epods--file-number-input-popover-width-mini-size)',
		},
		'compact': {
			width: 'var(--epods--file-number-input-popover-width-compact-size)',
		},
		'default': {
			width: 'var(--epods--file-number-input-popover-width-default-size)',
		},
	}

	return popoverSizes[size];
}

export const iconSize = (size) => {
	const iconSizes = {
		'mini': 'small',
		'compact': 'small',
		'default': 'small',
	}
	return iconSizes[size];
}

export const cssStyleBySize = (size) => {
	const typographyStyles = {
		'mini': {
			fontSize: 'var(--epods--font-size-c6)',
			lineHeight: 'var(--epods--line-height-base-h6)',
			marginTop: 'var(--epods--space-inset-xxs)',
		},
		'compact': {
			fontSize: 'var(--epods--font-size-c5)',
			lineHeight: 'var(--epods--line-height-base-h5)',
			marginTop: 'var(--epods--space-inset-xxs)',
		},
		'default': {
			fontSize: 'var(--epods--font-size-p)',
			lineHeight: 'var(--epods--line-height-base-h4)',
			marginTop: 'var(--epods--space-inset-xxs)',
		},
	}

	return typographyStyles[size];
}

export const itemFileNumberInputStyling = {
	fontWeight: '100',
	...borderRadius('var(--epods--border-radius)'),
	':hover': {
		outline: '1px solid var(--epods--color-border-active)',
		outlineOffset: '-1px',
	},
	...marginSize('0', '0px', '5px', '0px'),
	...paddingSize(
		'0',
		'var(--epods--dropdown-popover-option-padding-h)',
		'0',
		'var(--epods--dropdown-popover-option-padding-h)',
	),
}