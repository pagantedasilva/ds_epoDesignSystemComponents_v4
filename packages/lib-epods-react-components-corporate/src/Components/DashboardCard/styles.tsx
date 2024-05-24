import { StyleObject } from 'src/Themes';

export const rootStyles: StyleObject = {
	maxWidth: 'var(--epods--dashboardcard-root-width)',
	height: 'var(--epods--dashboardcard-root-height)',
	perspective: '1000px',
	zIndex: '0',
};

export const rootInnerStyles: StyleObject = {
	position: 'relative',
	width: '100%',
	height: '100%',
	borderRadius: 'var(--epods--border-radius)',
	transition: 'transform 0.8s',
	transformStyle: 'preserve-3d',
};

export const rootFlip: StyleObject = {
	transform: 'rotateY(180deg)',
};

export const cardPositioningStyles: StyleObject = {
	position: 'absolute',
	width: '100%',
	height: '100%',
	backfaceVisibility: 'hidden',
};

export const overlayRootStyles: StyleObject = {
	position: 'absolute',
	top: 0,
	height: '100%',
	width: '100%',
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'center',
	alignItems: 'center',
	paddingTop: 'var(--epods--dashboardcard-overlay-padding-top)',
	paddingBottom: 'var(--epods--dashboardcard-overlay-padding-bottom)',
	paddingRight: 'var(--epods--dashboardcard-overlay-padding-right)',
	paddingLeft: 'var(--epods--dashboardcard-overlay-padding-left)',
	backgroundColor: '#00000066',
	color: 'var(--epods--dashboardcard-overlay-color)',
	textAlign: 'center',
	borderRadius: 'var(--epods--border-radius)',
};

export const overlayTitleStyles: StyleObject = {
	fontSize: 'var(--epods--dashboardcard-overlay-title-font-size)',
	lineHeight: 'var(--epods--dashboardcard-overlay-title-line-height)',
	fontFamily: 'var(--epods--font-base-bold)',
	fontStyle: 'italic',
};

export const flipButtonStyle: StyleObject = {
	position: 'absolute',
	bottom: 'var(--epods--dashboardcard-flipbutton-bottom)',
	right: 'var(--epods--dashboardcard-flipbutton-right)',
};

export const closeButtonStyle: StyleObject = {
	position: 'absolute',
	top: 'var(--epods--dashboardcard-closebutton-bottom)',
	right: 'var(--epods--dashboardcard-closebutton-right)',
};

export const cardBackStyles: StyleObject = {
	border: '1px solid var(--epods--dashboardcard-back-border-color)',
	backgroundColor: 'var(--epods--dashboardcard-back-background-color)',
	borderRadius: 'var(--epods--border-radius)',
	position: 'absolute',
	width: '100%',
	height: '100%',
	transform: 'rotateY(180deg)',
	paddingTop: 'var(--epods--dashboardcard-back-padding-top)',
	paddingBottom: 'var(--epods--dashboardcard-back-padding-bottom)',
	paddingRight: 'var(--epods--dashboardcard-back-padding-right)',
	paddingLeft: 'var(--epods--dashboardcard-back-padding-left)',
};
