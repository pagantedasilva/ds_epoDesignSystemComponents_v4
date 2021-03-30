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
	const isSelected = props['aria-selected'] || props.className.indexOf('tree-node--selected') >= 0;
	console.log('props', props.disabled, props.name);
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
		borderRightColor: isSelected ? '#82B1FF' : 'transparent', //|| props.className.indexOf('tree-node--last') >= 0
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

export const LabelContainer = (props: any) => {
	const { children, ...rest } = props;
	return (
		<div
			{...rest}
			data-epo="treeview-label-container"
			style={{
				flexGrow: 1,
				display: 'flex',
				alignItems: 'center',
				overflow: 'hidden',
				padding: '2px',
				margin: '-2px',
			}}
		>
			{children}
		</div>
	);
};

export const LabelActions = (props: any) => {
	return (
		<div
			{...props}
			data-epo="treeview-label-actions"
			style={{ marginLeft: 'var(--epods--space-inset-s)', display: 'flex' }}
			onKeyDown={(e: any) => {
				e.stopPropagation();
			}}
			onClick={(e: any) => {
				e.stopPropagation();
			}}
		></div>
	);
};

export const Label = ({ ...args }: any) => {
	const [css, theme] = useStyletron();
	return (
		<span
			{...args}
			data-epo="treeview-label-label"
			className={
				css({
					flexGrow: 1,
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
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

export const LabelArrow = ({ isOpen, isBranch, onClick }: any) => {
	const [css, theme] = useStyletron();
	if (!isBranch) {
		return <div className="mr-s" style={{ width: '18px' }}></div>;
	}
	const clickProps = onClick
		? {
				onClick: (e: any) => {
					e.stopPropagation();
					onClick(e);
				},
				tabIndex: 0,
				role: 'button',
				onKeyDown: (e: any) => {
					e.stopPropagation();
					onClick(e);
				},
		  }
		: {};
	return isOpen ? (
		<MIcon
			icon="keyboard_arrow_down"
			size="18px"
			color="#5E7C8F"
			className={
				'mr-s ' + onClick &&
				css({ ':hover': { background: '#ffffff' }, marginRight: 'var(--epods--space-inset-s)' })
			}
			{...clickProps}
		></MIcon>
	) : (
		<MIcon
			icon="keyboard_arrow_right"
			size="18px"
			color="#5E7C8F"
			className={
				'mr-s ' + onClick &&
				css({ ':hover': { background: '#ffffff' }, marginRight: 'var(--epods--space-inset-s)' })
			}
			{...clickProps}
		></MIcon>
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
