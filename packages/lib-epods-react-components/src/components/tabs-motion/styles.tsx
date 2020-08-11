import { IDummyPropsLite } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = IDummyPropsLite & withPermissionsProps;
export const tabHighlightStyles = (props: any) => {
	return {
		background: 'transparent',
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
export const tabListStyles = () => {
	return {
		marginBottom: '0px',
	};
};
export const tabStyles = (active: boolean) => {
	return {
		color: active ? 'var(--epods--color-primary)' : 'var(--epods--color-black)',
		':hover': { color: 'var(--epods--color-primary)' },
	};
};
