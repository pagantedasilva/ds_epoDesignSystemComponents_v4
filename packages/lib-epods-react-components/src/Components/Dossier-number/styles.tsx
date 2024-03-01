import { borderRadius, 	marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const containerStylehBySize = (size) => {
	const containerSizes = {
		'mini': {
			maxWidth: 'var(--epods--dossier-number-container-mini-size)',
		},
		'compact': {
			maxWidth: 'var(--epods--dossier-number-container-compact-size)',
		},
		'default': {
			maxWidth: 'var(--epods--dossier-number-container-default-size)',
		},
	}

	return {
		borderColor: 'var(--epods--color-border)',
		borderWidth: '1px',
		borderStyle: 'solid',
		borderRadius: '4px',
		':hover': {
			borderColor: 'var(--epods--color-border-active)',
		},
		...containerSizes[size]
	}
}

export const popoverStylesBySize = (size) => {
	const popoverSizes = {
		'mini': {
			top: '5px', // 'var(--epods--dossier-number-popover-top-mini-size)',
			width: 'var(--epods--dossier-number-popover-width-mini-size)',
		},
		'compact': {
			top: '6px', // 'var(--epods--dossier-number-popover-top-compact-size)',
			width: 'var(--epods--dossier-number-popover-width-compact-size)',
		},
		'default': {
			top: '6px', // 'var(--epods--dossier-number-popover-top-default-size)',
			width: 'var(--epods--dossier-number-popover-width-default-size)',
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
			lineHeight: 'var(--epods--font-size-h6)',
			marginTop: 'var(--epods--space-inset-xxs)',
		},
		'compact': {
			fontSize: 'var(--epods--font-size-c5)',
			lineHeight: 'var(--epods--font-size-h5)',
			marginTop: 'var(--epods--space-inset-xxs)',
		},
		'default': {
			fontSize: 'var(--epods--font-size-p)',
			lineHeight: 'var(--epods--font-size-h4)',
			marginTop: 'var(--epods--space-inset-xxs)',
		},
	}

	return typographyStyles[size];
}

export const itemDossierNumberStyling = {
	fontWeight: '100',
	...borderRadius('var(--epods--border-radius)'),
	':hover': {
		borderWidth: '1px',
		borderStyle: 'solid',
		borderColor: 'var(--epods--color-border-active)'
	},
	...marginSize('0', '0px', '5px', '0px'),
	...paddingSize(
		'0',
		'var(--epods--dropdown-popover-option-padding-h)',
		'0',
		'var(--epods--dropdown-popover-option-padding-h)',
	),
}