import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { PopoverProps, StatefulPopoverProps } from '.';
import { borderRadius, marginSize, paddingSize } from '../../Utilities/utils/Theming';

const PopoverSizes: { [key: string]: string } = {
	large: 'var(--epods--popover-large-size)',
	default: 'var(--epods--popover-default-size)',
	compact: 'var(--epods--popover-compact-size)',
	mini: 'var(--epods--popover-mini-size)',
};

const PopoverPadding: { [key: string]: string } = {
	large: 'var(--epods--popover-large-padding)',
	default: 'var(--epods--popover-default-padding)',
	compact: 'var(--epods--popover-compact-padding)',
	mini: 'var(--epods--popover-mini-padding)',
};

export const popoverBaseStyle = ($theme: typeof Theme, props: StatefulPopoverProps & PopoverProps) => {
	const { size = 'default' } = props;

	const isPresetPopoverSize = ['large', 'default', 'compact', 'mini'].includes(size);
	const width = isPresetPopoverSize ? PopoverSizes[size] : size;

	const isPresetPopoverPaddingSize = ['large', 'default', 'compact', 'mini'].includes(size);
	const paddingValueSize = isPresetPopoverPaddingSize ? PopoverPadding[size] : size;

	return {
		backgroundColor: $theme.popover.popoverBackground,
		color: $theme.popover.popoverText,
		fontFamily: 'var(--epods--font-base)',
		border: 'none',
		...marginSize('0px', '0px', '0px', '0px'),
		...paddingSize(`${paddingValueSize}`, `${paddingValueSize}`, `${paddingValueSize}`, `${paddingValueSize}`),
		fontSize: $theme.popover.popoverFontSize,
		lineHeight: $theme.popover.popoverLineHeight,
		...borderRadius('0px'),
		':hover': {
			cursor: 'pointer',
		},
		maxWidth: width,
	};
};

export const popoverArrow = ($theme: typeof Theme, props: StatefulPopoverProps & PopoverProps) => {
	return {
		backgroundColor: $theme.popover.popoverBackground,
	};
};
