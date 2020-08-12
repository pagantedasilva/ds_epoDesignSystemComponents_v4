import { styled } from 'styletron-react';

export const tabHighlightStyles = (props: any) => {
	return {
		backgroundColor: 'transparent',
		':after': {
			content: '""',
			display: 'block',
			maxHeight: '25px',
			height: props?.orientation === 'vertical' ? '100%' : '2px',
			borderRadius: props?.orientation === 'vertical' ? '4px 0 0 4px' : '4px 4px 0 0',
			maxWidth: '47px',
			width: props?.orientation === 'vertical' ? '2px' : '100%',
			position: 'absolute',
			background: 'var(--epods--color-primary)',
			margin: '0 auto',
			left: props?.orientation === 'vertical' ? '0' : '50%',
			transform: 'translate(-50%, 50%)',
			bottom: props?.orientation === 'vertical' ? '50%' : '0',
		},
	};
};
export const tabBorderStyles = (props: any) => {
	return {
		height: props?.orientation === 'vertical' ? 'inherit' : '1px',
		width: props?.orientation === 'vertical' ? '1px' : 'inherit',
	};
};
export const tabListStyles = ({ arrows }: any) => {
	return {
		marginBottom: '0px',
		marginLeft: arrows ? '40px' : '0px',
		marginRight: arrows ? '40px' : '0px',
		overflow: 'hidden',
		justifyContent: 'flex-start',
	};
};

export const tabStyles = (active: boolean) => {
	return {
		color: active ? 'var(--epods--color-primary)' : 'var(--epods--color-black)',
		':hover': { color: 'var(--epods--color-primary)' },
	};
};

export const IconContainerLeft = styled('div', {
	position: 'absolute',
	width: '40px',
	height: '45px',
	paddingTop: '12px',
	background: 'transparent',
	cursor: 'pointer',
	left: 0,
	top: 0,
	zIndex: 9,
	':hover': { backgroundColor: 'var(--epods--color-background-btn-secondary-hover)' },
	boxShadow: '18px 0px 8px -8px var(--epods--color-white)',
});

export const IconContainerRight = styled('div', {
	position: 'absolute',
	width: '40px',
	height: '45px',
	paddingTop: '12px',
	background: 'transparent',
	cursor: 'pointer',
	right: 0,
	top: 0,
	zIndex: 9,
	':hover': { backgroundColor: 'var(--epods--color-background-btn-secondary-hover)' },
	boxShadow: '-18px 0px 8px -8px var(--epods--color-white)',
});

export const iconContainerButton = {
	background: 'transparent',
	display: 'block',
	cursor: 'pointer',
	borderWidth: 0,
};
