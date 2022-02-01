// import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
// import { StyleObject } from 'styletron-standard';

// export const dossierContainer = () => {
// 	return {
// 		width: 'var(--epods--dossier-input-width)',
// 	} as StyleObject;
// };

// export const modalContainer = () => {
// 	return {
// 		background: 'var(--epods--color-bg-input)',
// 		boxShadow: 'var(--epods--box-shadow-forth-elevation)',
// 		maxHeight: 'var(--epods--dossier-input-modal-height)',
// 		width: 'var(--epods--dossier-input-width)',
// 		border: '1px solid var(--epods--color-border)',
// 		marginLeft: 'var(--epods--space-inset-xxs)',
// 	} as StyleObject;
// };

// export const modalBody = () => {
// 	return {
// 		maxHeight: `var(--epods--dossier-input-modal-body-height)`,
// 		overflow: 'auto',
// 		padding: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const modalFooter = () => {
// 	return {
// 		alignItems: 'center',
// 		borderTop: '1px solid var(--epods--color-border)',
// 		display: 'flex',
// 		height: 'var(--epods--dossier-input-modal-footer-height)',
// 		justifyContent: 'center',
// 		margin: '0 var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const modalSectionSubtitle = () => {
// 	return {
// 		background: 'var(--epods--dossier-bg-color)',
// 		borderBottom: '1px solid var(--epods--color-border)',
// 		color: 'var(--epods--color-text-secondary)',
// 		padding: 'var(--epods--space-inset-s)',
// 	};
// };

// export const selectionRow = () => {
// 	return {
// 		...borderRadius('var(--epods--border-radius)'),
// 		...borderWidth('var(--epods--border-width)'),
// 		...borderColor('var(--epods--item-bg)'),
// 		...borderStyle('solid'),
// 		display: 'flex',
// 		justifyContent: 'space-between',
// 		padding: 'var(--epods--space-inset-xs)',
// 		marginTop: 'var(--epods--space-inset-s)',
// 		marginBottom: 'var(--epods--space-inset-s)',

// 		':hover': {
// 			borderColor: 'var(--epods--border-color-dark)',
// 		},
// 		cursor: 'pointer',
// 	} as StyleObject;
// };

// export const blueContainer = () => {
// 	return {
// 		background: 'var(--epods--color-bg-active)',
// 		display: 'flex',
// 		flexDirection: 'column',
// 		marginTop: 'var(--epods--space-inset-m)',
// 		padding: 'var(--epods--space-inset-m)',
// 	} as StyleObject;
// };

// export const boldSubtitle = () => {
// 	return {
// 		fontFamily: 'var(--epods--font-base-bold)',
// 		display: 'flex',
// 		alignItems: 'center',
// 	} as StyleObject;
// };

// export const noResultsBoldText = () => {
// 	return {
// 		marginLeft: 'var(--epods--space-inset-s)',
// 		overflow: 'hidden',
// 		textOverflow: 'ellipsis',
// 		whiteSpace: 'break-spaces',
// 	} as StyleObject;
// };

// export const modalHeaderText = () => {
// 	return {
// 		paddingTop: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const modalContent = () => {
// 	return {
// 		padding: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const externalLinkCenter = () => {
// 	return {
// 		alignSelf: 'center',
// 	} as StyleObject;
// };

// export const externalLinkLeft = () => {
// 	return {
// 		alignSelf: 'flex-start',
// 		marginTop: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const firstUserExamples = () => {
// 	return {
// 		marginTop: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const pointerCursor = ({ disabled }: any) => {
// 	return { cursor: disabled ? 'not-allowed' : 'pointer' } as StyleObject;
// };


//New code from develop
// import { borderColor, borderRadius, borderStyle, borderWidth, marginSize } from '../../Utilities/utils/Theming';
// import { StyleObject } from 'styletron-standard';

// export const dossierContainer = () => {
// 	return {
// 		width: 'var(--epods--dossier-input-width)',
// 	} as StyleObject;
// };

// export const modalContainer = () => {
// 	return {
// 		backgroundColor: 'var(--epods--color-bg-input)',
// 		boxShadow: 'var(--epods--box-shadow-forth-bottom)',
// 		maxHeight: 'var(--epods--dossier-input-modal-height)',
// 		width: 'var(--epods--dossier-input-width)',
// 		borderTopWidth: '1px',
// 		borderRightWidth: '1px',
// 		borderBottomWidth: '1px',
// 		borderLeftWidth: '1px',
// 		borderTopStyle: 'solid',
// 		borderRightStyle: 'solid',
// 		borderBottomStyle: 'solid',
// 		borderLeftStyle: 'solid',
// 		borderTopColor: 'var(--epods--color-border)',
// 		borderRightColor: 'var(--epods--color-border)',
// 		borderBottomColor: 'var(--epods--color-border)',
// 		borderLeftColor: 'var(--epods--color-border)',
// 		marginLeft: 'var(--epods--space-inset-xxs)',
// 	} as StyleObject;
// };

// export const modalBody = () => {
// 	return {
// 		maxHeight: `var(--epods--dossier-input-modal-body-height)`,
// 		overflow: 'auto',
// 		padding: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const modalFooter = () => {
// 	return {
// 		alignItems: 'center',
// 		borderTop: '1px solid var(--epods--color-border)',
// 		display: 'flex',
// 		height: 'var(--epods--dossier-input-modal-footer-height)',
// 		justifyContent: 'center',
// 		...marginSize('0',  'var(--epods--space-inset-s)', '0',  'var(--epods--space-inset-s)'),
// 	} as StyleObject;
// };

// export const modalSectionSubtitle = () => {
// 	return {
// 		backgroundColor: 'var(--epods--dossier-bg-color)',
// 		borderBottom: '1px solid var(--epods--color-border)',
// 		color: 'var(--epods--color-text-secondary)',
// 		padding: 'var(--epods--space-inset-s)',
// 	};
// };

// export const selectionRow = () => {
// 	return {
// 		...borderRadius('var(--epods--border-radius)'),
// 		...borderWidth('var(--epods--border-width)'),
// 		...borderColor('var(--epods--color-bg-transparent)'),
// 		...borderStyle('solid'),
// 		display: 'flex',
// 		justifyContent: 'space-between',
// 		padding: 'var(--epods--space-inset-xs)',
// 		marginTop: 'var(--epods--space-inset-s)',
// 		marginBottom: 'var(--epods--space-inset-s)',

// 		':hover': {
// 			...borderColor('var(--epods--color-border)'),
// 		},
// 		cursor: 'pointer',
// 	} as StyleObject;
// };

// export const blueContainer = () => {
// 	return {
// 		backgroundColor: 'var(--epods--color-bg-active)',
// 		display: 'flex',
// 		flexDirection: 'column',
// 		marginTop: 'var(--epods--space-inset-m)',
// 		padding: 'var(--epods--space-inset-m)',
// 	} as StyleObject;
// };

// export const boldSubtitle = () => {
// 	return {
// 		fontFamily: 'var(--epods--font-base-bold)',
// 		display: 'flex',
// 		alignItems: 'center',
// 	} as StyleObject;
// };

// export const noResultsBoldText = () => {
// 	return {
// 		marginLeft: 'var(--epods--space-inset-s)',
// 		overflow: 'hidden',
// 		textOverflow: 'ellipsis',
// 		whiteSpace: 'break-spaces',
// 	} as StyleObject;
// };

// export const modalHeaderText = () => {
// 	return {
// 		paddingTop: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const modalContent = () => {
// 	return {
// 		padding: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const externalLinkCenter = () => {
// 	return {
// 		alignSelf: 'center',
// 	} as StyleObject;
// };

// export const externalLinkLeft = () => {
// 	return {
// 		alignSelf: 'flex-start',
// 		marginTop: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const firstUserExamples = () => {
// 	return {
// 		marginTop: 'var(--epods--space-inset-s)',
// 	} as StyleObject;
// };

// export const pointerCursor = ({ disabled }: any) => {
// 	return { cursor: disabled ? 'not-allowed' : 'pointer' } as StyleObject;
// };
