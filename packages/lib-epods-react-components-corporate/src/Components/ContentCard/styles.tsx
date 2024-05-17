import { StyleObject } from 'styletron-react';

export const rootStyles: StyleObject = {
	zIndex: '0',
	position: 'relative',
	overflow: 'hidden',
	borderRadius: 'var(--epods--contentcard-root-radius)',
	border: '1px solid var(--epods--contentcard-root-border-color)',
	maxWidth: 'var(--epods--contentcard-root-width)',
};

export const contentRootStyles: StyleObject = {
	display: 'flex',
	flexDirection: 'column',
	gap: 'var(--epods--contentcard-content-gap)',
	paddingTop: 'var(--epods--contentcard-content-padding-top)',
	paddingBottom: 'var(--epods--contentcard-content-padding-bottom)',
	paddingRight: 'var(--epods--contentcard-content-padding-right)',
	paddingLeft: 'var(--epods--contentcard-content-padding-left)',
};

export const noMediaRootStyles: StyleObject = {
	height: 'var(--epods--space-inset-l)',
};

export const tagRootStyles: StyleObject = {
	zIndex: '2',
	position: 'absolute',
	top: 'var(--epods--contentcard-tag-top)',
	paddingTop: 'var(--epods--contentcard-tag-padding-top)',
	paddingBottom: 'var(--epods--contentcard-tag-padding-bottom)',
	paddingRight: 'var(--epods--contentcard-tag-padding-right)',
	paddingLeft: 'var(--epods--contentcard-tag-padding-left)',
	borderStartStartRadius: '0',
	borderStartEndRadius: 'var(--epods--contentcard-tag-radius)',
	borderEndEndRadius: 'var(--epods--contentcard-tag-radius)',
	borderEndStartRadius: '0',
	color: 'var(--epods--contentcard-tag-color)',
	backgroundColor: 'var(--epods--contentcard-tag-background-color)',
	fontSize: 'var(--epods--font-size-c6)',
	lineHeight: 'var(--epods--line-height-c6)',
	fontFamily: 'var(--epods--font-base-semibold)',
};

export const buttonMenuRootStyles: StyleObject = {
	position: 'absolute',
	top: 'var(--epods--contentcard-buttonmenu-top)',
	right: 'var(--epods--contentcard-buttonmenu-right)',
	display: 'flex',
	gap: 'var(--epods--contentcard-buttonmenu-gap)',
};

export const informationRootStyles: StyleObject = {
	color: 'var(--epods--contentcard-information-color)',
	fontSize: 'var(--epods--font-size-c5s)',
	lineHeight: 'var(--epods--line-height-c5s)',
	fontFamily: 'var(--epods--font-base-semibold)',
};

export const titleRootStyles: StyleObject = {
	color: 'var(--epods--contentcard-title-color)',
	marginTop: 'var(--epods--contentcard-title-margin-top)',
	marginBottom: 'var(--epods--contentcard-title-margin-bottom)',
};

export const keyPointsRootStyles: StyleObject = {
	color: 'var(--epods--contentcard-keypoints-color)',
	paddingTop: 'var(--epods--contentcard-keypoints-padding-top)',
	paddingBottom: 'var(--epods--contentcard-keypoints-padding-bottom)',
};

export const textRootStyles: StyleObject = {
	marginTop: 'var(--epods--contentcard-text-margin-top)',
	marginBottom: 'var(--epods--contentcard-text-margin-bottom)',
	fontSize: 'var(--epods--font-size-c5s)',
	lineHeight: 'var(--epods--line-height-c5s)',
};

export const tagSectionRootStyles: StyleObject = {
	paddingTop: 'var(--epods--contentcard-tagsection-padding-top)',
	paddingBottom: 'var(--epods--contentcard-tagsection-padding-bottom)',
	display: 'flex',
	flexWrap: 'wrap',
	gap: 'var(--epods--space-inset-xs)',
};

export const footerRootStyles: StyleObject = {
	paddingTop: 'var(--epods--contentcard-footer-padding-top)',
	borderTop: '1px solid var(--epods--contentcard-footer-border-color)',
};

export const overlayRootStyles: StyleObject = {
	zIndex: 1,
	position: 'absolute',
	top: 0,
	height: '100%',
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'center',
	alignItems: 'center',
	paddingTop: 'var(--epods--contentcard-overlay-padding-top)',
	paddingBottom: 'var(--epods--contentcard-overlay-padding-bottom)',
	paddingRight: 'var(--epods--contentcard-overlay-padding-right)',
	paddingLeft: 'var(--epods--contentcard-overlay-padding-left)',
	backgroundColor: '#00000066',
	color: 'var(--epods--contentcard-overlay-color)',
	textAlign: 'center',
};

export const overlayTitleRootStyles: StyleObject = {
	fontSize: 'var(--epods--font-size-h3)',
	lineHeight: 'var(--epods--line-height-h3)',
	fontFamily: 'var(--epods--font-base-bold)',
	fontStyle: 'italic',
};

export const overlayDividerRootStyles: StyleObject = {
	backgroundColor: 'var(--epods--contentcard-overlaydivider-background-color)',
	margin: 'var(--epods--contentcard-overlaydivider-margin)',
	width: 'var(--epods--contentcard-overlaydivider-width)',
	height: 'var(--epods--contentcard-overlaydivider-height)',
};

export const overlayTextRootStyles: StyleObject = {
	margin: 0,
};
