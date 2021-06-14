
import React from 'react';
import { focusRing } from '../../Themes/base/focusRing';
import ClearIcon from '@material-ui/icons/Clear';

export const CloseIcon = ({ role="button", tabIndex=0, style={}, ...args }: any) => {
	return (
		<ClearIcon
			{...args}
			role={role}
			tabIndex={tabIndex}
			style={{...{
				fontSize:"1.6rem",
				cursor: 'pointer',
				':focus': focusRing,
				width: "2.0rem",
				height: "2.0rem",
			}, ...style}}
		/>
	);
};

export const borderWidth = (value: string) => {
	return {
		borderTopWidth: value,
		borderBottomWidth: value,
		borderRightWidth: value,
		borderLeftWidth: value,
	}
}

export const borderColor = (value: string) => {
	return {
		borderTopColor: value,
		borderBottomColor: value,
		borderRightColor: value,
		borderLeftColor: value,
	}
}

export const borderStyle = (value: string) => {
	return {
		borderTopStyle: value,
		borderBottomStyle: value,
		borderRightStyle: value,
		borderLeftStyle: value,
	}
}

export const borderRadius = (value: string) => {
	return {
		borderTopLeftRadius: value,
		borderTopRightRadius: value,
		borderBottomRightRadius: value,
		borderBottomLeftRadius: value,
	}
}

export const marginSize = (top: string, right: string, bottom: string, left: string) => {
	return {
		marginTop: top,
		marginBottom: bottom,
		marginRight: right,
		marginLeft: left,
	}
}

export const paddingSize = (top: string, right: string, bottom: string, left: string) => {
	return {
		paddingTop: top,
		paddingBottom: bottom,
		paddingRight: right,
		paddingLeft: left,
	}
}