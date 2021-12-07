import React from 'react';
import { Modal } from 'baseui/modal';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { styled, useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { dialogHeaderIconStyles, dialogHeaderTextStyles } from './styles';
import { mergeOverrides } from 'baseui';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { kind = 'neutral', icon = 'chat_bubble', unstable_ModalBackdropScroll, overrides, ...rest } = props;
	const [css, theme]: any = useStyletron();
	const iconColor: any = {
		info: theme.dialog.borderColorInfo,
		positive: theme.dialog.borderColorPositive,
		warning: theme.dialog.borderColorWarning,
		negative: theme.dialog.borderColorNegative,
		neutral: theme.dialog.borderColorNeutral,
	};

	const DialogComponent = () => {
		return (
			<Modal
				{...rest}
				ref={ref}
				overrides={
					overrides
						? mergeOverrides(customOverrides(props, theme), overrides as any)
						: customOverrides(props, theme)
				}
				unstable_ModalBackdropScroll={true}
			>
				{!props.hideHeader && (
					<DialogHeader>
					{props.icon && (
						<div className={css(dialogHeaderIconStyles(theme))}>
							{typeof icon == 'string' ?
							<MIcon
								icon={icon}
								size={theme.dialog.iconSize}
								color={iconColor[kind] || iconColor.neutral}
							/> :
							icon }
						</div>
					)}
					<div className={css(dialogHeaderTextStyles(theme, props))}>{props.header}</div>
				</DialogHeader>
				)}
				{props.children}
			</Modal>
		);
	};
	return <DialogComponent />;
});

const DialogHeader = styled('div', ({ $theme }: any) => {
	return {
		display: 'flex',
		alignItems: 'center',
		marginBottom: $theme.dialog.headerMargin,
	};
});

export const DialogFooter = styled('div', ({ $theme }: any) => {
	return {
		display: 'flex',
		justifyContent: 'flex-end',
		alignItems: 'center',
		marginTop: $theme.dialog.footerMargin,
		width: '100%',
	};
});
