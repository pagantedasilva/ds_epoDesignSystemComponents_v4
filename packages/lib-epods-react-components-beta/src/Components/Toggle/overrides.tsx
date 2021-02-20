import { ToggleTrackBaseStyles, ToggleBaseStyles, ToggleTrack, ToggleCircleStyles } from './styles';
import { IDummyProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import React from 'react';
import { styled } from '../../Themes';

export const overrides = (props: IDummyProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: ToggleBaseStyles,
			props: {
				'data-epo': 'epo-toggle',
				...HTMLAttrs.dataProps,
				className: props.className,
				id: props.id,
				key: props.HtmlKey,
				ref: props.HtmlRef,
				title: props.HtmlTitle,
			},
		},
		Input: {
			props: {
				name: props.name,
				...HTMLAttrs.ariaProps,
				tabIndex: props.tabIndex,
			},
		},
		Toggle: {
			style: ({ $theme, $error, $checked, $isFocused }: any) =>
				ToggleCircleStyles({ $theme, $error, $checked, $isFocused }),
		},
		ToggleTrack: {
			style: ({ $theme, $checked, $isHovered, $error, $disabled }: any) => {
				let toggleProps = {};
				toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled);
				return { ...toggleProps, ...ToggleTrackBaseStyles };
			},
		},
	};
};




