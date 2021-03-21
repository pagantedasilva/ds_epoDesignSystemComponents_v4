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
	return {
		display: 'flex',
		alignItems: 'center',
		//justifyContent: 'space-between',
		opacity: props.isDisabled ? 0.5 : 1,
		padding: '14px 18px',
		backgroundColor: props.isSelected ? '#E3F2FD' : 'white',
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

export const TreeItem2 = ({ ...props }: any) => {
	return (
		<div
			style={
				{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					opacity: props.isDisabled ? 0.5 : 1,
					padding: '14px 18px',
					backgroundColor: props.isSelected ? '#E3F2FD' : 'white',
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
};

export const ArrowIcon = ({ isOpen }: any) => {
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
					})}
					{...rest}
				>
					<MIcon icon="" color="var(--epods--color-white)" size="18px" />
				</span>
			);
		default:
			return null;
	}
};
