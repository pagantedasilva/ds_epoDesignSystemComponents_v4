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
			},
		},
		Toggle: {
			style: ({ $theme, $error, $checked, $isFocused }: any) =>
				ToggleCircleStyles({ $theme, $error, $checked, $isFocused }),
		},
		ToggleTrack: {
			component: ({ $theme, $checked, $isHovered, $error, $disabled, ...props }: any) => (
				<LinkLabel role="button" tabindex="1" {...{
					...HTMLAttrs.ariaProps,
					title: props.HtmlTitle,
					name: props.name,
					tabIndex: props.tabIndex,
					$theme: $theme, 
					$checked: $checked,
					$isHovered: $isHovered,
					$error: $error,
					$disabled: $disabled
				}} {...props}>
					{props.children}
					<LinkLabelLabel {...{$checked: $checked}}>{$checked ? "On" : "Off"}</LinkLabelLabel>
				</LinkLabel>
			  ),
			/* props: {
				...HTMLAttrs.ariaProps,
				title: props.HtmlTitle,
				name: props.name,
				tabIndex: props.tabIndex,
			}, 
			style: ({ $theme, $checked, $isHovered, $error, $disabled }: any) => {
				let toggleProps = {};
				toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled);
				return { ...toggleProps, ...ToggleTrackBaseStyles };
			}, */
		},
	};
};



export const LinkLabel = styled<any, 'div', any>('div', ({ $theme, $checked, $isHovered, $error, $disabled, ...rest }) => {
	let toggleProps = {};
	toggleProps = ToggleTrack($theme, $isHovered, $error, $checked, $disabled);
	return { 
		width: 'calc(40px * 1.25)',
		marginRight: '4px',
		marginLeft: '6px',
		marginBottom: '4px',
		marginTop: '6px',
		height: '8px',
		display: 'flex',
		alignItems: 'center',
		position: 'relative',
		...toggleProps, 
		...ToggleTrackBaseStyles };
});



export const LinkLabelLabel = styled<any, 'span', any>('span', ({ $theme, $checked, $isHovered, $error, $disabled, ...rest }) => {
	const pos = $checked ? {left: '6px'} : {right: '8px'}
	return { 
		position: 'absolute', 
		...pos,
		color: 'white'
	 };
});



