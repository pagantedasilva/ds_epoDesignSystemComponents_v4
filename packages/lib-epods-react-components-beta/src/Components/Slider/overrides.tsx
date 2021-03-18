import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import {
	sliderRootStyles,
	sliderTrackStyles,
	sliderInnerTrackStyles,
	sliderThumbStyles,
	sliderInnerThumbStyles,
	sliderThumbValueStyles,
} from './styles';

export const overrides = (props: ISmartProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			...sliderRootStyles(props),
			props: {
				'data-epo': 'epo-slider',
				...HTMLAttrs.dataProps,
			},
		},
		Track: {
			...sliderTrackStyles(),
			props: {
				'data-epo': 'epo-slider',
			},
		},
		InnerTrack: {
			...sliderInnerTrackStyles(props),
			props: {
				'data-epo': 'epo-slider',
			},
		},
		Thumb: {
			...sliderThumbStyles(props.kind),
			props: {
				'data-epo': 'epo-slider',
				tabIndex: 0,
				id: props.id,
				...HTMLAttrs.ariaProps,
				'aria-label': 'slider-thumb',
			},
		},
		InnerThumb: {
			...sliderInnerThumbStyles(props.kind),
		},
		ThumbValue: {
			...sliderThumbValueStyles(props.kind),
			props: {
				'data-epo': 'epo-slider',
			},
		},
	};
};
