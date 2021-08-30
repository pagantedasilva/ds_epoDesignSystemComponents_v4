import React from 'react';
import { TreeView } from './';
import { flattenTree, propagateSelectChange } from './utils';
import { ColorPalette, styled, Theme, useStyletron } from '../../../Themes';
import { MIcon } from '../../../Components/Icon';
import { paddingSize } from '../../../Utilities/utils/Theming';
export { TreeView };
export { flattenTree };

export const TreeItem = styled<any, 'div', typeof Theme>('div', ({ $theme, ...props }: any) => {
	const isSelected = props['aria-selected'] || props.className.indexOf('tree-node--selected') >= 0;
	return {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		opacity: props.disabled ? 0.5 : 1,
		//padding: '0.6rem',
		...paddingSize(
			$theme.treeview.treeviewItemPaddingV,
			$theme.treeview.treeviewItemPaddingH,
			$theme.treeview.treeviewItemPaddingV,
			$theme.treeview.treeviewItemPaddingH,
		),
		fontFamily: 'var(--epods--font-secondary-semibold)',
		cursor: 'pointer',
		color: isSelected ? 'var(--epods--item-selected-text)' : 'var(--epods--item-text)',
		backgroundColor: isSelected ? 'var(--epods--item-selected)' : 'var(--epods--item-bg)',
		borderRightStyle: $theme.treeview.treeviewBorderStyle,
		borderRightWidth: $theme.treeview.treeviewBorderWidth,
		borderRightColor: isSelected ? 'var(--epods--item-selected-mark)' : 'transparent', //|| props.className.indexOf('tree-node--last') >= 0
		':hover': {
			backgroundColor: 'var(--epods--item-hover)',
		},
	};
});

export const TreeItemElement = styled<any, 'div', typeof Theme>('div', ({ $theme, ...props }: any) => {
	return {
		marginRight: 'var(--epods--space-inset-s)',
	};
});

export const LabelIcon = ({ icon }: any) => {
	return <MIcon icon={icon} size="2.4rem" color="var(--epods--color-text-brand)" className="mr-s"></MIcon>;
};

export const LabelContainer = (props: any) => {
	const { children, ...rest } = props;
	return (
		<div
			{...rest}
			data-epo="treeview-label-container"
			part="treeview-label-container"
			style={{
				flexGrow: 1,
				display: 'flex',
				alignItems: 'center',
				overflow: 'hidden',
				padding: '0.2rem',
				margin: '-0.2rem',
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
			part="treeview-label-actions"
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
			part="treeview-label-label"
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
		return <div className="mr-s" style={{ width: '1.8rem' }}></div>;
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
			size="1.8rem"
			color="var(--epods--color-text-brand)"
			className={
				'mr-s ' + onClick &&
				css({
					':hover': { background: '#ffffff' },
					marginRight: 'var(--epods--space-inset-s)',
				})
			}
			{...clickProps}
		></MIcon>
	) : (
		<MIcon
			icon="keyboard_arrow_right"
			size="1.8rem"
			color="var(--epods--color-text-brand)"
			className={
				'mr-s ' + onClick &&
				css({
					':hover': { background: '#ffffff' },
					marginRight: 'var(--epods--space-inset-s)',
				})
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
					part="epo-checkbox"
					className={css({
						display: 'flex',
						height: '1.8rem',
						width: '1.8rem',
						borderRadius: 'var(--epods--border-radius)',
						backgroundColor: 'var(--epods--color-bg-primary)',
						marginRight: 'var(--epods--space-inset-s)',
						paddingLeft: '0rem',
						cursor: 'pointer',
					})}
					{...rest}
				>
					<MIcon icon="check" color="var(--epods--color-text-brand)" size="1.8rem" />
				</span>
			);
		case 'none':
			return (
				<span
					data-epo="epo-checkbox"
					part="epo-checkbox"
					className={css({
						display: 'flex',
						height: '1.8rem',
						width: '1.8rem',
						borderRadius: 'var(--epods--border-radius)',
						backgroundColor: 'var(--epods--color-bluegrey-200)',
						marginRight: 'var(--epods--space-inset-s)',
						paddingLeft: '0rem',
						cursor: 'pointer',
					})}
					{...rest}
				>
					<MIcon icon="check" color="transparent" size="1.8rem" />
				</span>
			);
		case 'some':
			return (
				<span
					data-epo="epo-checkbox"
					part="epo-checkbox"
					className={css({
						display: 'flex',
						height: '1.8rem',
						width: '1.8rem',
						borderRadius: 'var(--epods--border-radius)',
						backgroundColor: 'var(--epods--color-bg-primary)',
						marginRight: 'var(--epods--space-inset-s)',
						paddingLeft: '0rem',
						cursor: 'pointer',
					})}
					{...rest}
				>
					<MIcon icon="remove" color="var(--epods--color-text-brand)" size="1.8rem" />
				</span>
			);
		default:
			return null;
	}
};
