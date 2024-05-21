import { StyleObject } from 'src/Themes';
import { paddingSize } from '@epo/epods-react-components-neutral/src/Utilities/utils/Theming';

export const rootStyles: StyleObject = {
	// width: 'var(--epods--flippingcard-root-width)',
	// boxShadow: 'var(--epods--flippingcard-root-shadow)',
	// borderRadius: 'var(--epods--flippingcard-root-border-radius)',
	// ...paddingSize(
	// 	'var(--epods--flippingcard-root-padding-top)',
	// 	'var(--epods--flippingcard-root-padding-right)',
	// 	'var(--epods--flippingcard-root-padding-bottom)',
	// 	'var(--epods--flippingcard-root-padding-left)',
	// ),
	// backgroundColor: 'var(--epods--flippingcard-root-background-color)',
	backgroundColor: 'transparent',
	width: 'var(--epods--flippingcard-root-width)',
	height: 'var(--epods--flippingcard-root-height)',
	border: '1px solid #f1f1f1',
	perspective: '1000px',
	zIndex: '0',
};

export const rootInnerStyles: StyleObject = {
	position: 'relative',
	width: '100%',
	height: '100%',
	transition: 'transform 0.8s',
	transformStyle: 'preserve-3d',
	':hover': {
		transform: 'rotateY(180deg)',
	},
};

export const cardPositioningStyles: StyleObject = {
	position: 'absolute',
	width: '100%',
	height: '100%',
	backfaceVisibility: 'hidden',
};

export const overlayRootStyles: StyleObject = {
	zIndex: 1,
	position: 'absolute',
	top: 0,
	height: '100%',
	width: '100%',
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'center',
	alignItems: 'center',
	paddingTop: 'var(--epods--flippingcard-overlay-padding-top)',
	paddingBottom: 'var(--epods--flippingcard-overlay-padding-bottom)',
	paddingRight: 'var(--epods--flippingcard-overlay-padding-right)',
	paddingLeft: 'var(--epods--flippingcard-overlay-padding-left)',
	backgroundColor: '#00000066',
	color: 'var(--epods--flippingcard-overlay-color)',
	textAlign: 'center',
};

export const overlayTitleStyles: StyleObject = {
	fontSize: 'var(--epods--flippingcard-overlay-title-font-size)',
	lineHeight: 'var(--epods--flippingcard-overlay-title-line-height)',
	fontFamily: 'var(--epods--font-base-bold)',
	fontStyle: 'italic',
};

export const flipButtonStyle: StyleObject = {
	position: 'absolute',
	bottom: 'var(--epods--flippingcard-flipbutton-bottom)',
	right: 'var(--epods--flippingcard-flipbutton-right)',
};

export const closeButtonStyle: StyleObject = {
	position: 'absolute',
	top: 'var(--epods--flippingcard-closebutton-bottom)',
	right: 'var(--epods--flippingcard-closebutton-right)',
};

export const cardBackStyles: StyleObject = {
	position: 'absolute',
	width: '100%',
	height: '100%',
	transform: 'rotateY(180deg)',
	paddingTop: 'var(--epods--flippingcard-back-padding-top)',
	paddingBottom: 'var(--epods--flippingcard-back-padding-bottom)',
	paddingRight: 'var(--epods--flippingcard-back-padding-right)',
	paddingLeft: 'var(--epods--flippingcard-back-padding-left)',
};
