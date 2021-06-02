import React from 'react';
import { Modal } from 'baseui/modal';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { styled, useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { dialogHeaderIconStyles, dialogHeaderTextStyles } from './styles';

export const View = (props: IDummyProps) => {
	const { kind = 'neutral', icon = 'chat_bubble', unstable_ModalBackdropScroll, ...rest } = props;
	const [css, theme]: any = useStyletron();
	const iconColor = {
		info: theme.dialog.dialogInfoText,
		positive: theme.dialog.dialogPositiveText,
		warning: theme.dialog.dialogWarningText,
		negative: theme.dialog.dialogNegativeText,
		neutral: theme.dialog.dialogNeutralText,
	};

	const DialogComponent = () => {
		return (
			<Modal {...rest} overrides={overrides(props, theme)} unstable_ModalBackdropScroll={true}>
				<DialogHeader>
					{props.icon && (
						<div className={css(dialogHeaderIconStyles(theme))}>
							<MIcon
								icon={icon}
								size={theme.dialog.iconSize}
								color={iconColor[kind] || iconColor.neutral}
							/>
						</div>
					)}
					<div className={css(dialogHeaderTextStyles(theme, props))}>{props.header}</div>
				</DialogHeader>
				{props.children}
			</Modal>
		);
	};
	return <DialogComponent />;
};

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
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: $theme.dialog.footerMargin,
		width: '100%',
	};
});
