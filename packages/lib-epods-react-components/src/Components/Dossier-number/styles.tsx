import { borderRadius } from '../../Utilities/utils/Theming';

export const containerWidthBySize = (size) => {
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

	return containerSizes[size]
}

export const popoverStylesBySize = (size) => {
	const popoverSizes = {
		'mini': {
			top: 'var(--epods--dossier-number-popover-top-mini-size)',
			width: 'var(--epods--dossier-number-popover-width-mini-size)',
		},
		'compact': {
			top: 'var(--epods--dossier-number-popover-top-compact-size)',
			width: 'var(--epods--dossier-number-popover-width-compact-size)',
		},
		'default': {
			top: 'var(--epods--dossier-number-popover-top-default-size)',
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
	borderWidth: '1px',
	borderStyle: 'solid',
	...borderRadius('var(--epods--border-radius)'),
	':hover': {
		backgroundColor: 'var(--epods--color-bg-visited)'
	}
}