import { borderRadius } from '../../Utilities/utils/Theming';

export const containerWidthBySize = (size) => {
	const containerSizes = {
		'mini': {
			maxWidth: '178px',
		},
		'compact': {
			maxWidth: '198px',
		},
		'default': {
			maxWidth: '202px',
		},
	}

	return containerSizes[size]
}

export const popoverStylesBySize = (size) => {
	const popoverSizes = {
		'mini': {
			top: '2px',
			width: '177px',
		},
		'compact': {
			top: '4px',
			width: '220px',
		},
		'default': {
			top: '5px',
			width: '220px',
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