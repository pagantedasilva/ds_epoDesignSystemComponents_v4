import { ToggleTrackBaseStyles, ToggleBaseStyles, ToggleTrack, ToggleCircleStyles } from './styles';
import { IDummyProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import React from 'react';
import { styled } from '../../Themes';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: IDummyProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: ToggleBaseStyles,
			props: {
				'data-epo': 'epo-toggle',
				part: 'epo-toggle',
				...HTMLAttrs.dataProps,
				className: props.className,
				...getBaseCustomProps(props),
			},
		},
		Input: {
			props: {
				id: props.id,
				...HTMLAttrs.ariaProps,
				...getFormCustomProps(props),
			},
		},
		Label: {
			props: {
				$as: 'span',
			},
			style: ({ $theme }: any) => {
				return {
					lineHeight: $theme.radio.labelHeight, // TODO: Need to review the CSS framework, it shod be 2.4rem when fontsize is 1.6rem
					fontFamily: 'var(--epods--font-secondary)',
					fontSize: $theme.radio.labelSize,
				};
			},
		},
		ToggleInner: {
			props: {
				$as: 'span',
			},
		},
		Toggle: {
			style: ({ $theme, $error, $checked, $isFocused }: any) => {
				return ToggleCircleStyles({ $theme, $error, $checked, $isFocused });
			},
			props: {
				$as: 'span',
			},
		},
		ToggleTrack: {
			style: ({ $theme, $checked, $isHovered, $error, $disabled }: any) => {
				let toggleProps = {};
				toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled);
				return { ...toggleProps, ...ToggleTrackBaseStyles };
			},
			props: {
				$as: 'span',
			},
		},
	};
};
