import { ToggleTrackBaseStyles, ToggleBaseStyles, ToggleTrack, ToggleCircleStyles } from './styles';
import { IDummyProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import React from 'react';
import { styled } from '../../Themes';
import { CheckboxOverrides } from 'baseui/checkbox';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { StyleObject } from 'styletron-standard';
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const overrides = (props: IDummyProps): CheckboxOverrides => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: ToggleBaseStyles,
			props: {
				'data-epo': 'epo-toggle',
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
			// props: {
			// 	$as: 'span',
			// },
			style: () => ({
				...marginSize('0', '0', '0', '0'),
				...paddingSize('0', '0', '0', '0'),
			}),
		},
		ToggleInner: {
			// props: {
			// 	$as: 'span',
			// },
		},
		Toggle: {
			style: ({ $theme, $error, $checked, $isFocused }: any) => {
				const styles = ToggleCircleStyles({ $theme, $error, $checked, $isFocused }) as StyleObject;
				return {
					...styles,
					...(props.innerLabels
						? {
								transform: $checked ? 'translateX(calc(100% + 14px))' : 'translateX(0)',
						  }
						: {}),
				};
			},
			// props: {
			// 	$as: 'span',
			// },
		},
		ToggleTrack: {
			style: ({ $theme, $checked, $isHovered, $error, $disabled }: any) => {
				let toggleProps = {};
				toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled);
				return {
					...toggleProps,
					...ToggleTrackBaseStyles,
					...(props.innerLabels
						? {
								position: 'relative',
								width: '54px',
								'::before': {
									position: 'absolute',
									left: '10px',
									top: '50%',
									transform: 'translateY(-50%)',
									// Note: what comes after "/" is the alternative text
									content: `"${props.innerLabels[0]}" / ""`,
									opacity: $checked ? 1 : 0,
								},
								'::after': {
									position: 'absolute',
									right: '10px',
									top: '50%',
									transform: 'translateY(-50%)',
									// Note: what comes after "/" is the alternative text
									content: `"${props.innerLabels[1]}" / ""`,
									opacity: $checked ? 0 : 1,
								},
								'::before, ::after': {
									color: $theme.colors.white,
									transition: 'opacity 200ms ease-out',
								},
						  }
						: {}),
				};
			},
			props: {
				$as: 'span',
			},
		},
	};
};
