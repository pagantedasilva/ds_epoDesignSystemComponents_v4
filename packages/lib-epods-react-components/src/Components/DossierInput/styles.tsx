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
		maxHeight: 'var(--epods--dossier-input-height)',
		width: 'var(--epods--dossier-input-width)',
	} as StyleObject;
};

export const modalBody = () => {
	return {
		maxHeight: `calc(var(--epods--dossier-input-height) - var(--epods--dossier-input-footer-height))`,
	} as StyleObject;
};

export const modalFooter = () => {
	return {
		borderTop: '0.1rem solid var(--epods--color-border)',
		height: 'var(--epods--dossier-input-footer-height)',
	} as StyleObject;
};

export const modalSectionSubtitle = () => {
	return {
		background: 'var(--epods--dossier-bg-color)',
		borderBottom: '0.1rem solid var(--epods--color-border)',
		color: 'var(--epods--color-text-secondary)',
	};
};

export const selectionRow = () => {
	return {
		borderStyle: 'solid',
		borderColor: 'var(--epods--item-bg)',
		borderRadius: 'var(--epods--border-radius)',
		borderWidth: 'var(--epods--border-width)',

		':hover': {
			borderColor: 'var(--epods--border-color-dark)',
		},
		cursor: 'pointer',
	};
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
