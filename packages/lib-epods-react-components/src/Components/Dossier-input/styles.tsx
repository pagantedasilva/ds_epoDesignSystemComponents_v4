import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { StyleObject } from 'styletron-standard';

export const modalContainer = () => {
	return {
		backgroundColor: 'transparent',
		maxHeight: 'var(--epods--dossier-input-modal-height)',
		width: 'var(--epods--dossier-input-width)',
		//marginLeft: 'var(--epods--space-inset-xxs)',
	} as StyleObject;
};

export const dropdownStyle = () => {
	return {
		maxHeight: `var(--epods--dossier-input-modal-body-height)`,
	} as StyleObject;
};

export const blueContainer = () => {
	return {
		backgroundColor: 'var(--epods--color-bg-info)',
		color: 'var(--epods--color-text-primary)',
		display: 'flex',
		flexDirection: 'column',
		padding: 'var(--epods--space-inset-m)',
		marginTop: 'var(--epods--space-inset-s)',
	} as StyleObject;
};

export const boldSubtitle = () => {
	return {
		fontFamily: 'var(--epods--font-secondary-bold)',
		color: 'var(--epods--color-text-primary)',
		display: 'flex',
		alignItems: 'center',
	} as StyleObject;
};

export const noResultsBoldText = () => {
	return {
		color: 'var(--epods--color-text-primary)',
		marginLeft: 'var(--epods--space-inset-m)',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		whiteSpace: 'break-spaces',
		textAlign: 'left',
	} as StyleObject;
};

export const modalHeaderText = () => {
	return {
		color: 'var(--epods--color-text-primary)',
		paddingLeft: 'var(--epods--space-inset-s)',
		paddingBottom: 'var(--epods--space-inset-s)',
		textAlign: 'left',
	} as StyleObject;
};

export const externalLinkCenter = () => {
	return {
		alignSelf: 'center',
	} as StyleObject;
};

export const externalLinkLeft = () => {
	return {
		alignSelf: 'flex-start',
		marginTop: 'var(--epods--space-inset-s)',
	} as StyleObject;
};

export const firstUserExamples = () => {
	return {
		marginTop: 'var(--epods--space-inset-s)',
		textAlign: 'left',
	} as StyleObject;
};

export const pointerCursor = (props: any) => {
	const { disabled, readOnly } = props;
	return { cursor: disabled || readOnly ? 'not-allowed' : 'pointer' } as StyleObject;
};

export const popoverStyle = () => {
	return {
		marginTop: 'var(--epods--space-inset-s)',
		boxShadow: 'var(--epods--box-shadow-third-bottom)',
		...borderRadius('var(--epods--border-radius)'),
		...borderStyle("solid"),
		...borderWidth("var(--epods--border-width)"),
		...borderColor("var(--epods--color-border-light)"),
		backgroundColor: 'transparent',
	} as StyleObject;
};
