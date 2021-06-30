import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { marginSize } from '../../Utilities/utils/Theming';

export const BreadcrumbsStylesListItems = (theme: typeof Theme) => {
	return {
		fontSize: theme.breadcrumbs.baseFontSize,
		color: theme.colors.breadcrumbsText,
		lineHeight: theme.breadcrumbs.baseFontHeight,
		display: 'flex',
		alignItems: 'center',
	};
};

export const BreadcrumbsStylesList = (theme: typeof Theme) => {
	return {
		display: 'flex',
		alignItems: 'baseline',
		flex: '0 1 auto',
		minWidth: '0',
		flexWrap: 'wrap' as any,
	};
};

export const breadcrumbsBaseStyle = (theme: typeof Theme) => {
	return {
		...marginSize('0', '0', '0', '0'),
		display: 'flex',
		fontFamily: theme.breadcrumbs.baseFont,
		border: 'none',
		listStyleType: 'none',
		lineHeight: theme.breadcrumbs.baseFontHeight,
		alignItems: 'last baseline',
		color: theme.colors.breadcrumbsText,
		flex: '0 1 auto',
		minWidth: '0',
	};
};

export const breadcrumbsSeparatorStyle = (theme: typeof Theme) => {
	return {
		color: theme.breadcrumbs.separatorColor,
		marginLeft: theme.breadcrumbs.separatorMargin,
		marginRight: theme.breadcrumbs.separatorMargin,
	};
};

export const breadcrumbsHomeIconStyle = (theme: typeof Theme) => {
	return {
		fontSize: '1.8rem',
		color: theme.colors.blueGrey500 + ' !important',
	};
};
