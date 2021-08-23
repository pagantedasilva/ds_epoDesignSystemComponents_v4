import { StyleObject } from 'styletron-standard';

const heightSizes: { [key: string]: string } = {
	small: '28.2rem',
	medium: '28.8rem',
	large: '32.4rem',
};

const widthSizes: { [key: string]: string } = {
	small: '28.8rem',
	medium: '28.8rem',
	large: '32.9rem',
};

export const dossierContainer = ({ size = 'medium' }) => {
	return {
		width: widthSizes[size],
	} as StyleObject;
};

export const modalContainer = ({ size = 'medium' }) => {
	return {
		width: widthSizes[size],
		maxHeight: heightSizes[size],
		background: 'var(--epods--color-bg-input)',
		marginLeft: '0.2rem',
		border: '0.1rem solid var(--epods--color-border)',
		boxShadow: 'var(--epods--box-shadow-forth-elevation)',
	} as StyleObject;
};

export const modalBody = ({ size = 'medium' }) => {
	return {
		maxHeight: `calc(${heightSizes[size]} - 4.9rem)`,
		overflow: 'scroll',
		padding: '0.6rem 0.8rem 0 0.8rem',
	} as StyleObject;
};

export const modalFooter = () => {
	return {
		borderTop: '0.1rem solid var(--epods--color-border)',
		margin: '0.3rem 0.8rem 0.3rem 0.8rem',
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		height: '3.8rem',
	} as StyleObject;
};

export const modalSectionSubtitle = () => {
	return {
		borderBottom: '1px solid var(--epods--color-border)',
		padding: '0.8rem',
		color: 'var(--epods--color-text-secondary)',
	};
};

export const selectionRow = () => {
	return {
		borderWidth: '0.1rem',
		borderRadius: '5px',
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
		display: 'flex',
		flexDirection: 'column',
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
