import { styled } from 'baseui';

export const tabRootStyles = (reverse: boolean, orientation: string, _$theme: any) => {
	return {
		flexDirection: reverse ? (orientation == 'horizontal' ? 'column-reverse' : 'row-reverse') : 'inherit',
		display: !reverse && orientation !== 'vertical' ? 'block' : 'flex',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
	};
};

export const tabHighlightStyles = (props: any, _$theme: any) => {
	let bRadius = '4px 0 0 4px';
	if (props?.orientation === 'vertical' && props.reverse) {
		bRadius = '0 4px 4px 0';
	}
	if (props?.orientation != 'vertical' && !props.reverse) {
		bRadius = '4px 4px 0 0';
	}
	if (props?.orientation != 'vertical' && props.reverse) {
		bRadius = '0 0 4px 4px';
	}

	return {
		backgroundColor: 'transparent',
		position: 'absolute',
		left: props.reverse && props.orientation == 'vertical' ? '0px' : 'inherit',
		top: props.reverse && props.orientation != 'vertical' ? '-3px' : 'inherit',
		':after': {
			content: '""',
			display: 'block',
			maxHeight: '25px',
			height: props?.orientation === 'vertical' ? '100%' : '2px',
			borderRadius: bRadius,
			maxWidth: '47px',
			width: props?.orientation === 'vertical' ? '2px' : '100%',
			position: 'absolute',
			background: 'var(--epods--color-primary)',
			margin: '0 auto',
			left: props?.orientation === 'vertical' ? (props.reverse ? '1px' : 'calc(100% - 1px)') : '50%',
			transform: 'translate(-50%, 50%)',
			bottom: props?.orientation === 'vertical' ? '50%' : '1px',
		},
	};
};
export const tabBorderStyles = (props: any, _$theme: any) => {
	return {
		height: props?.orientation === 'vertical' ? 'inherit' : '1px',
		width: props?.orientation === 'vertical' ? '1px' : 'inherit',
	};
};
export const tabListStyles = ({ arrows, headerColor }: any, _$theme: any) => {
	if (headerColor) {
		return {
			marginBottom: '0px',
			marginLeft: arrows ? '40px' : '0px',
			marginRight: arrows ? '40px' : '0px',
			overflow: 'hidden',
			justifyContent: 'flex-start',
			paddingBottom: '0px',
			paddingRight: '0px',
			backgroundColor: 'var(--epods--color-secondary)',
		};
	} else {
		return {
			marginBottom: '0px',
			marginLeft: arrows ? '40px' : '0px',
			marginRight: arrows ? '40px' : '0px',
			overflow: 'hidden',
			justifyContent: 'flex-start',
			paddingBottom: '0px',
			paddingRight: '0px',
		};
	}
};

export const IconContainerF = (props: any, pos: string) => {
	return styled('div', ({ $theme }: any) => {
		const posX = pos == 'left' ? { left: 0 } : { right: 0 };
		const posY = props.reverse ? { bottom: 0 } : { top: 0 };
		return {
			...{
				position: $theme?.tab?.icon?.position || 'absolute',
				width: '40px',
				height:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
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
	height: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
	width: '100%',
	paddingLeft: '4px',
};

/* const IconButton = styled('button', ({$theme}: any) => {
	return {
		background: $theme.colors.tabFill,
		display: 'block',
		cursor: 'pointer',
		borderWidth: 0,
		height: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		width: '100%',
		paddingLeft: '4px'
	};
  }); */
