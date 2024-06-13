import React from 'react';
import { borderColor, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { MIcon } from '../Icon';
import { languageProvider } from './i18n';
import { FileUploadOptions } from 'primereact/fileupload';

const createButtonOptions = (
    label: string,
    icon: React.ReactElement,
    className: string,
    noMarginRight: boolean,
    additional?: FileUploadOptions,
) => ({
    label: label || languageProvider.en[label + 'Label'],
    icon: icon,
    className: `p-fileupload-button ${className}`,
    style: {
        ...borderColor('var(--epods--color-border)'),
        ...borderWidth('1px'),
        ...borderStyle('solid'),
        ...noMarginRight && { marginRight: '0px' },
    },
    ...additional,
});

const getChooseLabel = (mode?: string, auto?: boolean, chooseLabel?: string) => {
    if (chooseLabel) {
        return chooseLabel;
    }

    return mode === 'basic'
        ? languageProvider.en.chooseLabel
        : auto ? languageProvider.en.chooseManyLabelAuto : languageProvider.en.chooseManyLabel
}

export const chooseOptions = (mode?: string, auto?: boolean, chooseLabel?: string, additional?: FileUploadOptions) => createButtonOptions(
    getChooseLabel(mode, auto, chooseLabel),
    <MIcon icon="add" size="small" className="p-fileupload-button-icon" />,
    'p-fileupload-choose-button',
    true,
    additional
);

export const uploadOptions = (additional?: FileUploadOptions) => createButtonOptions(
    'upload',
    <MIcon icon="file_upload" size="small" className="p-fileupload-button-icon" />,
    'p-fileupload-upload-button',
    true,
    additional
);

export const cancelOptions = (additional?: FileUploadOptions) => createButtonOptions(
    'cancel',
    <MIcon icon="delete_sweep" color='inherit' size="small" className="p-fileupload-button-icon" />,
    'p-fileupload-cancel-button',
    false,
    additional
);