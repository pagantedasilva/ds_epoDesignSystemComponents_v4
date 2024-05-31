import React from 'react';
import { borderColor, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { MIcon } from '../Icon';
import { languageProvider } from './i18n';

const createButtonOptions = (
    label: string,
    icon: React.ReactElement,
    className: string,
    noMarginRight: boolean,
) => ({
    label: label || languageProvider.en[label + 'Label'],
    icon: icon,
    className: `p-fileupload-button ${className}`,
    style: {
        ...borderColor('var(--epods--color-border)'),
        ...borderWidth('1px'),
        ...borderStyle('solid'),
        ...noMarginRight && { marginRight: '0px' },
    }
});

export const chooseOptions = createButtonOptions(
    'choose',
    <MIcon icon="add" size="small" className="p-fileupload-button-icon" />,
    'p-fileupload-choose-button',
    true,
);

export const uploadOptions = createButtonOptions(
    'upload',
    <MIcon icon="file_upload" size="small" className="p-fileupload-button-icon" />,
    'p-fileupload-upload-button',
    true,
);

export const cancelOptions = createButtonOptions(
    'cancel',
    <MIcon icon="delete_sweep" color='inherit' size="small" className="p-fileupload-button-icon" />,
    'p-fileupload-cancel-button',
    false,
);