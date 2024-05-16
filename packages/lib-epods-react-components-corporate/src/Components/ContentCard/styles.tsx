import { StyleObject } from "styletron-react";

export const rootStyles = {
    zIndex: '0',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 'var(--epods--contentcard-root-radius)',
    border: '1px solid var(--epods--contentcard-root-border-color)',
    maxWidth: 'var(--epods--contentcard-root-width)'
} as StyleObject;

export const contentRootStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--epods--contentcard-content-gap)',
    paddingTop: 'var(--epods--contentcard-content-padding-top)',
    paddingBottom: 'var(--epods--contentcard-content-padding-bottom)',
    paddingRight: 'var(--epods--contentcard-content-padding-right)',
    paddingLeft: 'var(--epods--contentcard-content-padding-left)',
} as StyleObject;

export const noMediaRootStyles = {
    height: 'var(--epods--space-inset-l)',
} as StyleObject;

export const tagRootStyles = {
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
    fontFamily: 'var(--epods--font-base-semibold)'
} as StyleObject;

export const buttonMenuRootStyles = {
    position: 'absolute',
    top: 'var(--epods--contentcard-buttonmenu-top)',
    right: 'var(--epods--contentcard-buttonmenu-right)',
    display: 'flex',
    gap: 'var(--epods--contentcard-buttonmenu-gap)',
} as StyleObject;

export const informationRootStyles = {
    color: 'var(--epods--contentcard-information-color)',
    fontSize: 'var(--epods--font-size-c5s)',
    lineHeight: 'var(--epods--line-height-c5s)',
    fontFamily: 'var(--epods--font-base-semibold)'
} as StyleObject;

export const titleRootStyles = {
    color: 'var(--epods--contentcard-title-color)',
    marginTop: 'var(--epods--contentcard-title-margin-top)',
    marginBottom: 'var(--epods--contentcard-title-margin-bottom)',
} as StyleObject;

export const keyPointsRootStyles = {
    color: 'var(--epods--contentcard-keypoints-color)',
    paddingTop: 'var(--epods--contentcard-keypoints-padding-top)',
    paddingBottom: 'var(--epods--contentcard-keypoints-padding-bottom)',
} as StyleObject;

export const textRootStyles = {
    marginTop: 'var(--epods--contentcard-text-margin-top)',
    marginBottom: 'var(--epods--contentcard-text-margin-bottom)',
    fontSize: 'var(--epods--font-size-c5s)',
    lineHeight: 'var(--epods--line-height-c5s)'
} as StyleObject;

export const tagSectionRootStyles = {
    paddingTop: 'var(--epods--contentcard-tagsection-padding-top)',
    paddingBottom: 'var(--epods--contentcard-tagsection-padding-bottom)',
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--epods--space-inset-xs)'
} as StyleObject;

export const footerRootStyles = {
    paddingTop: 'var(--epods--contentcard-footer-padding-top)',
    borderTop: '1px solid var(--epods--contentcard-footer-border-color)',
} as StyleObject;

export const overlayRootStyles = {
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
} as StyleObject;

export const overlayTitleRootStyles = {
    fontSize: 'var(--epods--font-size-h3)',
    lineHeight: 'var(--epods--line-height-h3)',
    fontFamily: 'var(--epods--font-base-bold)',
    fontStyle: 'italic',
} as StyleObject;

export const overlayDividerRootStyles = {
    backgroundColor: 'var(--epods--contentcard-overlaydivider-background-color)',
    margin: 'var(--epods--contentcard-overlaydivider-margin)',
    width: 'var(--epods--contentcard-overlaydivider-width)',
    height: 'var(--epods--contentcard-overlaydivider-height)',
} as StyleObject;

export const overlayTextRootStyles = {
    margin: 0,
} as StyleObject;
