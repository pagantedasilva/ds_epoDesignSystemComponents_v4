import { CaptionBase, LabelBase } from './styles';

export const overrides = (props: any) => {
	return {
		Label: {
			style: ({ $theme, $disabled, $error, $positive }: any) => {
				return {
					...LabelBase($theme, $disabled, $error, $positive, props.size),
					marginBottom: '0.5rem',
				};
			},
			props: {
				...props['label-props'],
			},
		},
		Caption: {
			style: ({ $theme, $disabled, $error, $positive }: any) => {
				return {
					...CaptionBase($theme, $disabled, $error, $positive, props.size),
					marginTop: '0.5rem',
				};
			},
			props: {
				...props['caption-props'],
			},
		},
	};
};
