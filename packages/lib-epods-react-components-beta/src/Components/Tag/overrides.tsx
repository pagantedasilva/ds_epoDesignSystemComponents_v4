import React from "react";
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles } from './styles';

export const overrides = (props: any) => {
    return {
        Root: {
            style: ({ $variant }: any) => {
                tagDefaultStyles;
                if ($variant === VARIANT.outlined) {
                    return { ...tagDefaultStyles, ...tagOutlinedStyles };
                } else return tagDefaultStyles;
            },
            props: {
                'data-qa': props.dataQA,
                className: props.spacing,
            },
        },
        Action: {
            style: tagActionStyles,
        },
        ActionIcon: {
            component: () => (
                <Delete
                    color={
                        props.variant === 'solid'
                            ? Theme.colors.white
                            : props.disabled === true
                            ? Theme.colors.tagNeutralFontDisabled
                            : Theme.colors.tagNeutralLightFont
                    }
                />
            ),
        },
    }
}