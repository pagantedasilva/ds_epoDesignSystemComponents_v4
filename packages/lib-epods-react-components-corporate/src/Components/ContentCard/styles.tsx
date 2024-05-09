import { StyleObject } from "styletron-react";

export const rootStyles = {
    position: 'relative',
    borderRadius: 'var(--epods--contentcard-root-radius)',
    border: '1px solid var(--epods--contentcard-root-border-color)',
    maxWidth: 'var(--epods--contentcard-root-width)'
}

export const contentRootStyles = {
    paddingTop: 'var(--epods--contentcard-content-padding-top)',
    paddingBottom: 'var(--epods--contentcard-content-padding-bottom)',
    paddingRight: 'var(--epods--contentcard-content-padding-right)',
    paddingLeft: 'var(--epods--contentcard-content-padding-left)',
}

export const tagRootStyles = {
    position: 'absolute',
    top: 'var(--epods--contentcard-tag-top)',
    padding: 'var(--epods--contentcard-tag-padding)',
    borderRadius: '0 var(--epods--contentcard-tag-radius) var(--epods--contentcard-tag-radius) 0',
    color: 'var(--epods--contentcard-tag-color)',
    backgroundColor: 'var(--epods--contentcard-tag-background-color)',
    
    // TODO review
    fontFamily: 'Open Sans',
    fontSize: '12px',
    fontWeight: '600',
    lineHeight: '16px',
} as StyleObject;

export const buttonMenuRootStyles = {
    position: 'absolute',
    top: 'var(--epods--contentcard-button-top)',
    right: 'var(--epods--contentcard-button-right)',
    display: 'flex',
    gap: 'var(--epods--contentcard-button-gap)',
} as StyleObject;

