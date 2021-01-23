import { CaptionBase, LabelBase } from './styles';

export const overrides = {
    Label: {
        style: ({ $theme, $disabled, $error, $positive }: any) => {
            return {
                ...LabelBase($theme, $disabled, $error, $positive),
            };
        },
    },
    Caption: {
        style: ({ $theme, $disabled, $error, $positive }: any) => {
            return {
                ...CaptionBase($theme, $disabled, $error, $positive),
            };
        },
    },
}