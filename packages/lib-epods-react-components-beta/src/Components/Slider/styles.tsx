import { StyleObject } from 'styletron-react';
import { KIND } from '.';
import { borderRadius } from '../../Utilities/utils/Theming';
import { focusRing } from '../../Themes/base/focusRing';
import { IDummyProps } from './types';

export const sliderRootStyles = (props: IDummyProps) => {
	return {
		style: () => {
			return {
				opacity: props.disabled ? 0.6 : 1,
			};
		},
	};
};

export const sliderTrackStyles = () => {
	return {
		style: ({ $theme }: any) => {
			return {
				paddingBottom: $theme.slider.trackPaddingBottom,
			} as StyleObject;
		},
	};
};

export const sliderInnerTrackStyles = (props: IDummyProps) => {
	const thumbsNumber = props.value.length;
	return {
		style: ({ $theme }: any) => {
			return {
				background:
					thumbsNumber > 1
						? `linear-gradient(to right, ${$theme.slider.trackBackground} 0%, ${$theme.slider.trackBackground} ${props.value[0]}%, ${$theme.slider.trackActiveBackground} ${props.value[0]}%, ${$theme.slider.trackActiveBackground} ${props.value[1]}%, ${$theme.slider.trackBackground} ${props.value[1]}%, ${$theme.slider.trackBackground} 100%)`
						: `linear-gradient(to right, ${$theme.slider.trackActiveBackground} 0%, ${$theme.slider.trackActiveBackground} ${props.value[0]}%, ${$theme.slider.trackBackground} ${props.value[0]}%, ${$theme.slider.trackBackground} 100%)`,
				height: $theme.slider.trackHeight,
			} as StyleObject;
		},
	};
};

export const sliderThumbStyles = (props: IDummyProps) => {
	return {
		style: ({ $theme }: any) => {
			if (props.kind === 'circle') {
				return {
					height: $theme.slider.thumbCircleWidh,
					width: $theme.slider.thumbCircleHeight,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					...borderRadius('var(--epods--icon-size-large)'),
					textAlign: 'center' as 'center',
					backgroundColor: $theme.slider.thumbBackground,
					fontSize: 'var(--epods--font-size-p)',
					boxShadow: '0px 4px 8px var(--epods--color-bluegrey-500);',
					':focus': props.disabled ? null : focusRing,
				} as StyleObject;
			}
			return {
				':focus': props.disabled ? null : focusRing,
			};
		},
	};
};

export const sliderInnerThumbStyles = (kind: KIND[keyof KIND] | undefined) => {
	return {
		style: () => {
			if (kind === 'circle') {
				return {
					display: 'none',
				} as StyleObject;
			}
		},
	};
};

export const sliderThumbValueStyles = (kind: KIND[keyof KIND] | undefined) => {
	return {
		style: ({ $theme }: any) => {
			if (kind === 'circle') {
				return {
					top: 'opx',
				};
			}
			return {
				fontSize: $theme.slider.fontSize,
				lineHeight: $theme.slider.lineHeight,
				top: $theme.slider.thumbValueTop,
			} as StyleObject;
		},
	};
};
