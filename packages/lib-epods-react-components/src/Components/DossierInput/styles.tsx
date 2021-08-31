import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { StyleObject } from 'styletron-standard';

export const dossierContainer = () => {
	return {
		width: 'var(--epods--dossier-input-width)',
	} as StyleObject;
};

export const modalContainer = () => {
	return {
		background: 'var(--epods--color-bg-input)',
		boxShadow: 'var(--epods--box-shadow-forth-elevation)',
		maxHeight: 'var(--epods--dossier-input-modal-height)',
		width: 'var(--epods--dossier-input-width)',
	} as StyleObject;
};

export const modalBody = () => {
	return {
		maxHeight: `var(--epods--dossier-input-modal-body-height)`,
	} as StyleObject;
};

export const modalFooter = () => {
	return {
		height: 'var(--epods--dossier-input-modal-footer-height)',
	} as StyleObject;
};

export const modalSectionSubtitle = () => {
	return {
		background: 'var(--epods--dossier-bg-color)',
		color: 'var(--epods--color-text-secondary)',
	};
};

export const selectionRow = () => {
	return {
		...borderRadius('var(--epods--border-radius)'),
		...borderWidth('var(--epods--border-width)'),
		...borderColor('var(--epods--item-bg)'),
		...borderStyle('solid'),

		':hover': {
			borderColor: 'var(--epods--border-color-dark)',
		},
		cursor: 'pointer',
	} as StyleObject;
};

export const blueContainer = () => {
	return {
		background: 'var(--epods--color-bg-active)',
	} as StyleObject;
};

export const boldSubtitle = () => {
	return {
		fontFamily: 'var(--epods--font-secondary-bold)',
	} as StyleObject;
};

export const pointerCursor = ({ disabled }: any) => {
	return { cursor: disabled ? 'not-allowed' : 'pointer' } as StyleObject;
};
