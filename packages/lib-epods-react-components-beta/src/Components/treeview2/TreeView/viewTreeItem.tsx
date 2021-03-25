import { css } from '@storybook/theming';
import React from 'react';
import { StyleObject } from 'styletron-react';
import { styled, useStyletron } from '../../../Themes';
import { Theme } from '../../../Themes/themeProvider/ThemeProvider';
import { paddingSize } from '../../../Utilities/utils/Theming';
import { MIcon } from '../../Icon';
import { TreeView } from './';
import { flattenTree, propagateSelectChange } from './utils';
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
		...paddingSize(
			$theme.treeview.treeviewItemPaddingV,
			$theme.treeview.treeviewItemPaddingH,
			$theme.treeview.treeviewItemPaddingV,
			$theme.treeview.treeviewItemPaddingH,
		),
		fontFamily: 'var(--epods--font-secondary-semibold)',
		cursor: 'pointer',
		color: '#333',
		backgroundColor: isSelected ? '#E3F2FD' : 'white',
		borderRightStyle: $theme.treeview.treeviewBorderStyle,
		borderRightWidth: $theme.treeview.treeviewBorderWidth,
		borderRightColor: isSelected ? '#E3F2FD' : 'transparent', //|| props.className.indexOf('tree-node--last') >= 0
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

export const LabelIcon = ({ icon }: any) => {
	return <MIcon icon={icon} size="24px" color="rgb(94, 124, 143)" className="mr-s"></MIcon>;
};
export const Label = ({ ...args }: any) => {
	return (
		<span
			{...args}
			className={
				css({
					fontFamily: 'var(--epods--font-secondary-semibold)',
					fontSize: 'var(--epods--font-size-p)',
					lineHeight: 'var(--epods--line-heiht-p)',
				}) +
				' ' +
				args.className
			}
		></span>
	);
};

export const LabelArrow = ({ isOpen, isBranch }: any) => {
	if (!isBranch) {
		return <div className="mr-s" style={{ width: '18px' }}></div>;
	}
	return isOpen ? (
		<MIcon icon="keyboard_arrow_down" size="18px" color="#5E7C8F" className="mr-s"></MIcon>
	) : (
		<MIcon icon="keyboard_arrow_right" size="18px" color="#5E7C8F" className="mr-s"></MIcon>
	);
};

export const LabelCheckBox = ({ variant, ...rest }: any) => {
	const [css, theme] = useStyletron();
	switch (variant) {
		case 'all':
			return (
				<span
					data-epo="epo-checkbox"
					className={css({
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-primary)',
						marginRight: 'var(--epods--space-inset-s)',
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
					data-epo="epo-checkbox"
					className={css({
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-bluegrey-200)',
						marginRight: 'var(--epods--space-inset-s)',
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
					data-epo="epo-checkbox"
					className={css({
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-primary)',
						marginRight: 'var(--epods--space-inset-s)',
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
