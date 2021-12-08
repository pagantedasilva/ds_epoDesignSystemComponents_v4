import React from 'react';
import { Modal } from 'baseui/modal';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { styled, useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { dialogHeaderIconStyles, dialogHeaderTextStyles } from './styles';
import { mergeOverrides } from 'baseui';
import { driver } from 'styletron-standard';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { kind = 'neutral', icon = 'chat', unstable_ModalBackdropScroll, overrides, size, layout, ...rest } = props;
	const [css, theme]: any = useStyletron();
	const iconColor: any = {
		info: theme.dialog.dialogInfoIcon,
		positive: theme.dialog.dialogPositiveIcon,
		warning: theme.dialog.dialogWarningIcon,
		negative: theme.dialog.dialogNegativeIcon,
		neutral: theme.dialog.dialogNeutralIcon,
	};
	const myRef = React.useRef<any>();

	const DialogComponent = () => {
		return (
			<div>
				<Modal
					{...rest}
					size={layout}
					ref={ref}
					overrides={
						overrides
							? mergeOverrides(customOverrides(props, theme), overrides as any)
							: customOverrides(props, theme)
					}
					unstable_ModalBackdropScroll={true}
					mountNode={myRef.current}
				>
					{!props.hideHeader && (
						<DialogHeader>
							{props.icon && (
								<div className={css(dialogHeaderIconStyles(theme))}>
									{typeof icon == 'string' ? (
										<MIcon
											icon={icon}
											size={theme.dialog.iconSize}
											color={iconColor[kind] || iconColor.neutral}
										/>
									) : (
										icon
									)}
								</div>
							)}
							<div className={css(dialogHeaderTextStyles(theme, props))}>{props.header}</div>
						</DialogHeader>
					)}
					{props.children}
				</Modal>
			</div>
		);
	};
	return (
		<>
			<DialogComponent />
			<span ref={myRef}></span>
		</>
	);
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
