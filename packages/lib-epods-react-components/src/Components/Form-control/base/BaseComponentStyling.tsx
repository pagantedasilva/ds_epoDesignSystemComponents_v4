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
					...CaptionBase($theme, $disabled, $error, $positive, props.size, props.warning),
					marginTop: '5px',
					backgroundColor: 'red',
				};
			},
			props: {
				...props['caption-props'],
			},
		},
	};
};
