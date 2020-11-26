export const labelStyle = {
	alignItems: 'center',
	display: 'flex',
	fontSize: 'var(--epods--font-size-p)',
	fontFamily: 'var(--epods--font-secondary)',
	color: 'var(--epods--color-tree-view-label)',
	height: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
	width: 'calc(100% - 100px)',
};

export const textStyle = (fontWeight: string) => {
	return {
		flexGrow: '1' as any,
		fontWeight: fontWeight as any,

		whiteSpace: 'nowrap' as any,
		overflow: 'hidden' as any,
		textOverflow: 'ellipsis' as any,
	};
};

export const treeLabelStyles = (isSelected: any, trayNavigation?: boolean) => {
	return {
		outlineColor: 'var(--epods--color-focus)',
		':hover': { backgroundColor: 'var(--epods--color-tree-view-background-hover)' },
		backgroundColor: isSelected ? 'var(--epods--color-tree-view-background-selected)' : 'transparent',
		borderRightWidth:
			isSelected && trayNavigation ? 'var(--epods--border-right-tree-view-tray-navigation)' : 'inherit',
		borderRightStyle:
			isSelected && trayNavigation
				? ('var(--epods--border-solid-tree-view-tray-navigation)' as any)
				: ('none' as any),
		borderRightColor:
			isSelected && trayNavigation ? 'var(--epods--color-border-right-tree-view-traynav)' : 'transparent',
	};
};

export const treeIconStyles = () => {
	return {
		color: 'var(--epods--color-brand-blue)',
	};
};
