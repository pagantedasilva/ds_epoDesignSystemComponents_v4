import React from 'react';
import { StyleObject } from 'styletron-react';
import { styled, useStyletron } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
import TreeView from './TreeView';
import { flattenTree, propagateSelectChange } from './TreeView/utils';
export { TreeView };
export { flattenTree };

export const TreeItem = styled<any, 'div', typeof Theme>('div', ({ $theme, ...props }: any) => {
	console.log('TreeItem :: props :: ', props);
	const isSelected = props['aria-selected'] || props.className.indexOf('tree-node--selected') >= 0;
	return {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		opacity: props.disabled ? 0.5 : 1,
		padding: 'var(--epods--treeview-item-padding-v) var(--epods--treeview-item-padding-h)',
		backgroundColor: isSelected ? '#E3F2FD' : 'white',
		borderRightWidth:
			isSelected || props.className.indexOf('tree-node--last') >= 0
				? 'var(--epods--border-right-tree-view-tray-navigation)'
				: 'inherit',
		borderRightStyle:
			isSelected || props.className.indexOf('tree-node--last') >= 0
				? ('var(--epods--border-solid-tree-view-tray-navigation)' as any)
				: ('none' as any),
		borderRightColor:
			isSelected || props.className.indexOf('tree-node--last') >= 0
				? 'var(--epods--color-border-right-tree-view-traynav)'
				: 'transparent',
		':hover': {
			backgroundColor: '#ECEFF1',
		},
	};
});
export const TreeItemElement = styled<any, 'div', typeof Theme>('div', ({ $theme, ...props }: any) => {
	return {
		marginRight: 'var(--epods--space-inset-s)',
	};
});

/* export const TreeItem2 = ({ ...props }: any) => {
	return (
		<div
			style={
				{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					opacity: props.isDisabled ? 0.5 : 1,
					padding: '14px 18px',
					backgroundColor: props.isSelected ? 'red' : 'white',
					':hover': {
						backgroundColor: '#ECEFF1',
					},
				} as StyleObject
			}
			{...props}
		>
			<div
				style={{
					flexGrow: 1,
					display: 'flex',
					alignItems: 'center',
				}}
			>
				{props.children}
			</div>
			<div>{props.actions}</div>
		</div>
	);
}; */

export const ArrowIcon = ({ isOpen, isBranch }: any) => {
	if (!isBranch) {
		return <div style={{ width: '18px' }}></div>;
	}
	return isOpen ? (
		<MIcon icon="keyboard_arrow_down" size="18px" color="#5E7C8F" className="mr-s"></MIcon>
	) : (
		<MIcon icon="keyboard_arrow_right" size="18px" color="#5E7C8F" className="mr-s"></MIcon>
	);
};

export const CheckBoxIcon = ({ variant, ...rest }: any) => {
	const [css, theme] = useStyletron();
	switch (variant) {
		case 'all':
			return (
				<span
					className={css({
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-primary)',
						marginRight: '8px',
						paddingLeft: '0px',
						cursor: 'pointer',
					})}
					{...rest}
				>
					<MIcon icon="check" color="var(--epods--color-white)" size="18px" />
				</span>
			);
		case 'none':
			return (
				<span
					className={css({
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-bluegrey-200)',
						marginRight: '8px',
						paddingLeft: '0px',
						cursor: 'pointer',
					})}
					{...rest}
				>
					<MIcon icon="check" color="transparent" size="18px" />
				</span>
			);
		case 'some':
			return (
				<span
					className={css({
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-primary)',
						marginRight: '8px',
						paddingLeft: '0px',
						cursor: 'pointer',
					})}
					{...rest}
				>
					<MIcon icon="remove" color="var(--epods--color-white)" size="18px" />
				</span>
			);
		default:
			return null;
	}
};
