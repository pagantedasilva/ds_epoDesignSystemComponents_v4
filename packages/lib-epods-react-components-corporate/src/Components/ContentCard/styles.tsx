import { StyleObject } from "styletron-react";

export const rootStyles = {
    zIndex: '0',
    position: 'relative',
    borderRadius: 'var(--epods--contentcard-root-radius)',
    border: '1px solid var(--epods--contentcard-root-border-color)',
    maxWidth: 'var(--epods--contentcard-root-width)'
}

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
    height: '40px',
} as StyleObject;

export const tagRootStyles = {
    zIndex: '2',
    position: 'absolute',
    top: 'var(--epods--contentcard-tag-top)',
    padding: 'var(--epods--contentcard-tag-padding)',
    borderRadius: '0 var(--epods--contentcard-tag-radius) var(--epods--contentcard-tag-radius) 0',
    color: 'var(--epods--contentcard-tag-color)',
    backgroundColor: 'var(--epods--contentcard-tag-background-color)',
    
    // TODO review
    fontSize: '12px',
    fontWeight: '600',
    lineHeight: '16px',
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

    // TODO review
    fontSize: '14px',
    fontWeight: '600',
    lineHeight: '20px',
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
} as StyleObject;

export const tagSectionRootStyles = {
    paddingTop: 'var(--epods--contentcard-tagsection-padding-top)',
    paddingBottom: 'var(--epods--contentcard-tagsection-padding-bottom)',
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
    padding: 'var(--epods-contentcard-overlay-padding)',
    backgroundColor: '#00000066',
    color: 'var(--epods-contentcard-overlay-color)',
    textAlign: 'center',
} as StyleObject;

export const overlayTitleRootStyles = {

    //TODO review
    fontSize: '25px',
    fontStyle: 'italic',
    fontWeight: '800',
    lineHeight: '32px',
} as StyleObject;

export const overlayDividerRootStyles = {
    backgroundColor: 'var(--epods-contentcard-overlaydivider-background-color)',
    margin: 'var(--epods-contentcard-overlaydivider-margin)',
    width: 'var(--epods-contentcard-overlaydivider-width)',
    height: 'var(--epods-contentcard-overlaydivider-height)',
} as StyleObject;

export const overlayTextRootStyles = {
    margin: 0,
} as StyleObject;

