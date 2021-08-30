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
		marginLeft: '0.2rem',
		maxHeight: 'var(--epods--dossier-input-height)',
		width: 'var(--epods--dossier-input-width)',
	} as StyleObject;
};

export const modalBody = () => {
	return {
		maxHeight: `calc(var(--epods--dossier-input-height) - var(--epods--dossier-input-footer-height))`,
		overflow: 'scroll',
		padding: '0.8rem 0.8rem 0 0.8rem',
	} as StyleObject;
};

export const modalFooter = () => {
	return {
		borderTop: '0.1rem solid var(--epods--color-border)',
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		height: 'var(--epods--dossier-input-footer-height)',
	} as StyleObject;
};

export const modalSectionSubtitle = () => {
	return {
		borderBottom: '0.1rem solid var(--epods--color-border)',
		padding: '0.8rem',
		background: 'var(--epods--dossier-bg-color)',
		color: 'var(--epods--color-text-secondary)',
	};
};

export const selectionRow = () => {
	return {
		borderWidth: 'var(--epods--border-width)',
		borderRadius: '0.5rem',
		borderStyle: 'solid',
		borderColor: 'var(--epods--item-bg)',
		padding: '0.4rem',
		margin: '0.4rem 0',
		display: 'flex',
		justifyContent: 'space-between',

		':hover': {
			borderColor: 'var(--epods--border-color-dark)',
			borderStyle: 'solid',
		},
		cursor: 'pointer',
	};
};

export const noResultsMessage = () => {
	return {
		paddingTop: '0.8rem',
	};
};

export const noResultsModal = () => {
	return {
		padding: '0.8rem',
	};
};

export const blueContainer = () => {
	return {
		background: 'var(--epods--color-bg-active)',
		padding: '1.5rem',
		marginTop: '1.5rem',
	} as StyleObject;
};

export const boldSubtitle = () => {
	return {
		fontFamily: 'var(--epods--font-secondary-bold)',
		display: 'flex',
		alignItems: 'center',
	} as StyleObject;
};

export const pointerCursor = ({ disabled }: any) => {
	if (disabled)
		return {
			cursor: 'not-allowed',
		};

	return {
		cursor: 'pointer',
	} as StyleObject;
};
