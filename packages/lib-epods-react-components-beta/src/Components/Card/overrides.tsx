import React from 'react';
import { Icon } from '../Icon';
import { EpoCardGeneralStyles } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const EpoCardTitle = () => {
		return (
			<div
				style={{
					paddingBottom: 'var(--epods--space-inset-m)',
					borderBottom: 'solid 1px #d8d8d8',
					display: 'flex',
				}}
			>
				<span
					style={{
						alignItems: 'center',
						display: 'flex',
					}}
				>
					{props.icon && <Icon icon={props.icon} for="button" />}
				</span>
				{props.title && <h3 style={EpoCardGeneralStyles.cardHeaderTitleStyle(props.icon)}>{props.title}</h3>}
			</div>
		);
	};

	return {
		Contents: {
			style: {
				//TODO: move to styles.tsx
				marginTop: '0 !important',
				marginBottom: '0 !important',
				marginLeft: '0 !important',
				marginRight: '0 !important',
				paddingTop: '0 !important',
				paddingBottom: '0 !important',
				paddingLeft: '0 !important',
				paddingRight: '0 !important',
			},
		},
		Root: {
			style: EpoCardGeneralStyles.cardRootStyle(props),
			props: {
				id: props.id,
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				className: props.className,
			},
		},
		Body: {
			style: {
				//TODO: move to styles.tsx
				marginTop: '0 !important',
				marginBottom: '0 !important',
				marginLeft: '0 !important',
				marginRight: '0 !important',
				paddingTop: '0 !important',
				paddingBottom: '0 !important',
				paddingLeft: '0 !important',
				paddingRight: '0 !important',
			},
		},
		Action: {
			style: {
				//TODO: move to styles.tsx
				marginTop: '0 !important',
				marginBottom: '0 !important',
				marginLeft: '0 !important',
				marginRight: '0 !important',
				paddingTop: '0 !important',
				paddingBottom: '0 !important',
				paddingLeft: '0 !important',
				paddingRight: '0 !important',
			},
		},
		Title: {
			style: { display: 'none' },
			component: EpoCardTitle,
		},
	};
};
