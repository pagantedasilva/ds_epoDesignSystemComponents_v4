/* 
import React from 'react';
import { borderColor, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { MIcon } from '../Icon';
import { languageProvider } from './i18n';

const createButtonOptions = (
    label: string,
    icon: React.ReactElement,
    backgroundColor: string,
    textColor: string,
    hoverColor: string,
    activeColor: string,
    disabledColor: string,
    disabledBackgroundColor: string,
    noMarginRight: boolean
) => ({
    label: label || languageProvider.en[label + 'Label'],
    icon: icon,
    //className: "p-fileUpload-button",
    style: {
         ...borderColor('var(--epods--color-border)'),
        ...borderWidth('1px'),
        ...borderStyle('solid'), 
        ...noMarginRight && { marginRight: '0px' },
        backgroundColor: backgroundColor,
        color: textColor,
        fill: textColor,
        ':hover': {
            color: textColor,
            fill: textColor,
            backgroundColor: hoverColor,
        },
        ':active': {
            backgroundColor: activeColor,
            color: textColor,
            fill: textColor,
        },
        ':disabled, [aria-disabled="true"]': {
            backgroundColor: disabledBackgroundColor,
            color: disabledColor,
            fill: disabledColor,
            cursor: 'default',
        },
        ':visited': {
            color: textColor,
        }, 
    }
});

export const chooseOptions = createButtonOptions(
    'choose',
    <MIcon icon="add" size="small" className="p-fileUpload-button-icon" />,
    'var(--epods--color-bg-tertiary)',
    'var(--epods--color-text-button-tertiary)',
    'var(--epods--color-bg-tertiary-hover)',
    'var(--epods--color-bg-tertiary-active)',
    'var(--epods--color-text-button-tertiary-disabled)',
    'var(--epods--color-bg-tertiary-disabled)',
    true,
);

export const uploadOptions = createButtonOptions(
    'upload',
    <MIcon icon="file_upload" size="small" className="p-fileUpload-button-icon" />,
    'var(--epods--color-bg-primary)',
    'var(--epods--color-text-button)',
    'var(--epods--color-bg-primary-hover)',
    'var(--epods--color-bg-primary-active)',
    'var(--epods--color-text-button)',
    'var(--epods--color-bg-primary-disabled)',
    true,
);

export const cancelOptions = createButtonOptions(
    'cancel',
    <MIcon icon="delete_sweep" color='inherit' size="small" className="p-fileUpload-button-icon" />,
    'var(--epods--color-bg-secondary)',
    'var(--epods--color-text-button-secondary)',
    'var(--epods--color-bg-secondary-hover)',
    'var(--epods--color-bg-secondary-active)',
    'var(--epods--color-text-button-secondary-disabled)',
    'var(--epods--color-bg-secondary-disabled)',
    false
); */