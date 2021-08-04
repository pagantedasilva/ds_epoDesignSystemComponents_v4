import React from 'react';
import { MIcon } from '../../Components/Icon';
import { useStyletron } from '../../Themes';
import { focusRing } from '../../Themes/base/focusRing';

export const CloseIcon = ({ style = {}, role = 'button', tabIndex = 0, ...args }: any) => {
	const [css]: any = useStyletron();
	return (
		<MIcon
			{...args}
			icon="close"
			size="1.8rem"
			role={role}
			tabIndex={tabIndex}
			className={css({
				cursor: 'pointer',
				':focus': focusRing,
				color: 'var(--epods--color-text-primary)',
				...style,
			})}
		/>
	);
};

export const borderWidth = (value: string) => {
	return {
		borderTopWidth: value,
		borderBottomWidth: value,
		borderRightWidth: value,
		borderLeftWidth: value,
	};
};

export const borderColor = (value: string) => {
	return {
		borderTopColor: value,
		borderBottomColor: value,
		borderRightColor: value,
		borderLeftColor: value,
	};
};

export const borderStyle = (value: string) => {
	return {
		borderTopStyle: value,
		borderBottomStyle: value,
		borderRightStyle: value,
		borderLeftStyle: value,
	};
};

export const borderRadius = (value: string) => {
	return {
		borderTopLeftRadius: value,
		borderTopRightRadius: value,
		borderBottomRightRadius: value,
		borderBottomLeftRadius: value,
	};
};

export const marginSize = (top: string, right: string, bottom: string, left: string) => {
	return {
		marginTop: top,
		marginBottom: bottom,
		marginRight: right,
		marginLeft: left,
	};
};

export const paddingSize = (top: string, right: string, bottom: string, left: string) => {
	return {
		paddingTop: top,
		paddingBottom: bottom,
		paddingRight: right,
		paddingLeft: left,
	};
};
