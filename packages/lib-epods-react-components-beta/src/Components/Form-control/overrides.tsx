import { CaptionBase, LabelBase } from './styles';

export const overrides = {
    Label: {
        style: ({ $theme, $disabled, $error, $positive }: any) => {
            return {
                ...LabelBase($theme, $disabled, $error, $positive),
                marginBottom: '5px'
            };
        },
    },
    Caption: {
        style: ({ $theme, $disabled, $error, $positive }: any) => {
            return {
                ...CaptionBase($theme, $disabled, $error, $positive),
                marginTop: '5px'
            };
        },
    },
}