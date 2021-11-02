import { styled } from 'baseui';
import { IDummyProps } from './types';
import { StyleObject } from 'styletron-react';

export const tabWrapperStyles = (props: IDummyProps) => {
	return {
		position: 'relative',
		marginLeft: props.arrows ? '0.1rem' : '',
	} as StyleObject;
};

export const tabRootStyles = (reverse: boolean, orientation: string) => {
	return {
		flexDirection: reverse ? (orientation === 'horizontal' ? 'column-reverse' : 'row-reverse') : 'inherit',
		display: !reverse && orientation !== 'vertical' ? 'block' : 'flex',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
	};
};

export const tabHighlightStyles = (props: IDummyProps) => {
	let bRadius = 'var(--epods--border-radius) 0 0 var(--epods--border-radius)';
	if (props?.orientation === 'vertical' && props.reverse) {
		bRadius = '0 var(--epods--border-radius) var(--epods--border-radius) 0';
	}
	if (props?.orientation !== 'vertical' && !props.reverse) {
		bRadius = 'var(--epods--border-radius) var(--epods--border-radius) 0 0';
	}
	if (props?.orientation !== 'vertical' && props.reverse) {
		bRadius = '0 0 var(--epods--border-radius) var(--epods--border-radius)';
	}

	return {
		backgroundColor: 'transparent',
		transitionDuration: '0 !important',
		position: 'absolute',
		left: props.reverse && props.orientation === 'vertical' ? '0rem' : 'inherit',
		top: props.reverse && props.orientation !== 'vertical' ? '-0.3rem' : 'inherit',
		':after': {
			content: '""',
			display: 'block',
			maxHeight: '2.5rem',
			height: props?.orientation === 'vertical' ? '100%' : '0.2rem',
			borderRadius: bRadius,
			minWidth: props?.orientation === 'vertical' ? '0.2rem' : '2rem',
			maxWidth: 'calc(100% - 4rem)',
			width: props?.orientation === 'vertical' ? '0.2rem' : '100%',
			position: 'absolute',
			background: props.noUnderline ? 'transparent' : 'var(--epods--color-bg-primary)',
			margin: '0 auto',
			left: props?.orientation === 'vertical' ? (props.reverse ? '0.1rem' : 'calc(100% - 0.1rem)') : '50%',
			transform: 'translate(-50%, 50%)',
			bottom: props?.orientation === 'vertical' ? '50%' : '0.1rem',
		},
	};
};

export const tabBorderStyles = (props: IDummyProps) => {
	if (props.noUnderline) {
		return {
			opacity: 0,
		};
	}
	return {
		height:
			props?.orientation === 'vertical' && !props?.fitTabs
				? 'inherit'
				: props?.orientation !== 'vertical' && props?.fitTabs
				? '0rem'
				: '0.1rem',
		width: props?.orientation === 'vertical' ? '0.1rem' : 'inherit',
	};
};

export const tabListStyles = ({ arrows, headerColor, fitTabs }: IDummyProps) => {
	const base = {
		marginBottom: '0rem',
		marginLeft: arrows ? '4rem' : '0rem',
		marginRight: arrows ? '4rem' : '0rem',
		overflow: 'hidden',
		justifyContent: 'flex-start',
		paddingBottom: '0rem',
		paddingRight: '0rem',
		display: fitTabs ? 'inline-flex' : 'flex',
		borderBottom: fitTabs ? '0.06rem solid rgb(226, 226, 226)' : 'inherit',
	};
	if (headerColor) {
		return { ...base, backgroundColor: 'var(--epods--color-bluegrey-50)' };
	} else {
		return base;
	}
};

export const IconContainerF = (props: any, pos: string) => {
	return styled('div', ({ $theme }: any) => {
		const posX = pos == 'left' ? { left: 0 } : { right: 0 };
		const posY = props.reverse ? { bottom: 0 } : { top: 0 };
		return {
			...{
				position: $theme?.tab?.icon?.position || 'absolute',
				width: '4rem',
				height:
					'calc(var(--epods--line-height-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 0.2rem)',
				paddingTop: '0',
				background: 'transparent',
				cursor: 'pointer',
				zIndex: 9,
			},
			...posX,
			...posY,
		};
	});
};

export const iconContainerButton = {
	background: 'transparent',
	display: 'block',
	cursor: 'pointer',
	borderWidth: 0,
	height: 'calc(var(--epods--line-height-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 0.2rem)',
	width: '100%',
	paddingLeft: '0.4rem',
};
