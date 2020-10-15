import { Badge } from 'components/badge';
import React from 'react';

export const multiSumaryDropdown = (props: any) => {
	if (props.multi && props.searchable) {
		return {
			component: (_props: any) => {
				return (
					<div>
						{props.textMultiSummary && props.textMultiSummary}
						{props.badge
							? !props.textMultiSummary && (
									<Badge color="red"> {props.value?.length ? props.value?.length : 0} </Badge>
							  )
							: !props.textMultiSummary && props.value?.length + ' item(s) selected  '}
						{_props?.children}
					</div>
				);
			},
		};
	}
	return {};
};

export const tagOverrideDropdown = (props: any) => {
	return {
		props: {
			overrides: {
				Root: {
					style: {
						borderBottomLeftRadius: 'var(--epods--space-inset-strech-st)',
						borderBottomRightRadius: 'var(--epods--space-inset-strech-st)',
						borderTopRightRadius: 'var(--epods--space-inset-strech-st)',
						borderTopLeftRadius: 'var(--epods--space-inset-strech-st)',
						borderWidth: '0',
						color: 'var(--epods--color-white)',
						backgroundColor: 'var(--epods--color-tag-default)',
						display: props.multi && props.searchable ? 'none' : 'inherit',
					},
				},
				Action: {
					style: {
						borderBottomLeftRadius: '0',
						borderBottomRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
						borderTopRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
						borderTopLeftRadius: '0',
						paddingRight: '10px',
						color: 'var(--epods--color-white)',
						':hover': {
							backgroundColor: 'var(--epods--color-tag-default-hover)',
							color: 'var(--epods--color-white)',
						},
						':focus': {
							backgroundColor: 'var(--epods-color-tag-default-active)',
						},
					},
				},
				Text: {
					style: {
						fontFamily: 'var(--epods--font-secondary-semibold)',
						fontSize: 'var(--epods--font-size-h6)',
						fontWeight: 'var(--epods--font-width-progress-steps)',
						fontStretch: 'var(--epods--property-normal)',
						fontStyle: 'var(--epods--property-normal)',
						lineHeight: 'var(--epods--line-height-25)',
					},
				},
				ActionIcon: {
					style: {
						transform: 'scale(1.2)',
					},
					//component: () => <Icon icon="close" color={'white'} />,
				},
			},
		},
	};
};
