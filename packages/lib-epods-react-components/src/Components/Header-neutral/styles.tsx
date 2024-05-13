import { borderRadius, marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const headerRootStyles = ({ zIndex, size, backgroundColor }) => {
	console.log('backgroundColor', backgroundColor);

	return {
		height: size == 'compact'
			? 'var(--epods--header-container-compact-height)'
			: 'var(--epods--header-container-default-height)',
		fontSize: size == 'compact'
			? 'var(--epods--font-size-base-h5)'
			: 'var(--epods--font-size-base-h4)',
		display: 'flex',
		justifyContent: 'space-between',
		borderBottomWidth: '2px',
		borderBottomStyle: 'solid',
		borderBottomColor: 'var(--epods--color-bluegrey-500)',
		alignItems: 'center',
		position: 'relative',
		backgroundColor,
		color: 'var(--epods--color-text-primary)',
		zIndex: zIndex || 1051, //  it should be more than --epods--zindex-off-canvas: 1050;
	};
};

export const iconWrapperStyle = size => {
	return size === "compact" ? {
		width: '36px',
		height: '36px',
	} : {
		width: '42px',
		height: '42px',
	};
}

export const dividerStyle = ({ hasLeftSpacing = true, hasRightSpacing = true }) => ({
	borderLeft: '1px solid var(--epods--color-bluegrey-100)',
	height: '24px',
	marginLeft: hasLeftSpacing ? 'var(--epods--space-inset-s2)' : '0px',
	marginRight: hasRightSpacing ? 'var(--epods--space-inset-s2)' : '0px',
})

export const sideCanvasTitleStyle = {
	fontSize: '20px',
	lineHeight: '26px',
	fontWeight: 700,
	margin: '0px',
}