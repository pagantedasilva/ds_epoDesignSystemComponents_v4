import { CaptionBase, LabelBase } from './styles';

export const overrides = (props: any) => {
	return {
		Label: {
			style: ({ $theme, $disabled, $error, $positive }: any) => {
				return {
					...LabelBase($theme, $disabled, $error, $positive),
					marginBottom: '5px',
				};
			},
			props: {
				...props['label-props'],
			},
		},
		Caption: {
			style: ({ $theme, $disabled, $error, $positive }: any) => {
				return {
					...CaptionBase($theme, $disabled, $error, $positive),
					marginTop: '5px',
				};
			},
			props: {
				...props['caption-props'],
			},
		},
	};
};
