import { Badge } from '../Badge';
import React from 'react';

export const multiSumaryDropdown = (props: any) => {
	if (props.preset == "multi") {
		return {
			component: (_props: any) => {
				return (
					<div style={{display: 'flex', justifyContent: "space-between", flex: "1"}}>
						{props.textMultiSummary && props.textMultiSummary}
						{props.badge
							? !props.textMultiSummary && (
								<> 
									<div style={{color: "#9E9E9E"}}> {props.placeholder}</div>
									<div> <Badge theme="grey">{props.value?.length ? props.value?.length : 0} </Badge></div>
								</>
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
						borderWidth: '1px',
						borderColor: '#37474F',
						color: '#37474F',
						backgroundColor: 'white',
						display: props.multi && props.searchable ? 'none' : 'inherit',
						marginTop: '2px',
						marginBottom: '2px',
						marginLeft: '0',
						':focus': {
							boxShadow: '0 0 0 2px var(--epods--color-focus)'
						},
						height: '22px',
						["@media screen and (min-width: 1921px)"]: {
							height: '24px',
						}
					},
				},
				Action: {
					style: {
						borderBottomLeftRadius: '0',
						borderBottomRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
						borderTopRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
						borderTopLeftRadius: '0',
						paddingRight: '10px',
						color: '#37474F',
						':hover': {
							backgroundColor: '#F5F5F5',
						},
						':active': {
							backgroundColor: '#EEEEEE',
						},
						':selected': {
							backgroundColor: '#EEEEEE',
						},
						':focus': {
							backgroundColor: 'var(--epods-color-tag-default-active)',
						},
						height: '20px',
						["@media screen and (min-width: 1921px)"]: {
							height: '22px',
						}
					},
				},
				Text: {
					style: {
						fontFamily: 'var(--epods--font-secondary)',
						fontSize: 'var(--epods--font-size-p)',
						lineHeight: 'var(--epods--line-height-25)',
					},
				},
				ActionIcon: {
					style: {
						transform: 'scale(1.1)',
					},
				},
			},
		},
	};
};
