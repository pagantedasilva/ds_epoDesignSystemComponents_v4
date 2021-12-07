import { CaptionBase, LabelBase } from '../styles';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: any) => {
	return {
		Root: {
			props: {
				part: `epo-formcontrol-${meta.version}`,
				'data-epo': `epo-formcontrol-${meta.version}`,
			},
		},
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
					background: 'red',
				};
			},
			props: {
				...props['caption-props'],
			},
		},
	};
};
