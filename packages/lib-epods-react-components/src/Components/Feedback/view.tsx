import { mergeOverrides, useStyletron } from 'baseui';
import { Toast } from 'baseui/toast';
import React, { ReactNode } from 'react';
import { FeedbackError } from '../../Icons/FeedbackError';
import { MIcon } from '../Icon';
import { Link } from '../Link';
import { StatefulTooltip } from '../Tooltip';
import { overrides as customOverrides } from './overrides';
import {
	fluidBodyContentStyle,
	fluidBodyStyle,
	snackbarBaseStyles,
	snackbarBaseStylesInline,
	snackbarBodyStyle,
	snackbarIconStyle,
	snackbarLinkStyle,
	snackbarTitleStyle,
	staticBodyContentStyle,
} from './styles';
import { IDummyProps, KIND } from './types';

const AUTOMATIC_TITLES = {
	info: 'Information',
	positive: 'Success',
	warning: 'Warning',
	negative: 'Error',
};

const getKindIconAndColor = (kind: keyof typeof KIND): { kindIcon: string; colorIcon: string } => {
	switch (kind) {
		case 'positive':
			return {
				kindIcon: 'check_circle',
				colorIcon: 'var(--epods--color-signal-success-icon)',
			};
		case 'negative':
			return {
				kindIcon: 'error',
				colorIcon: 'var(--epods--color-signal-error-icon)',
			};
		case 'warning':
			return {
				kindIcon: 'warning',
				colorIcon: 'var(--epods--color-signal-warning-icon)',
			};
		default:
			return {
				kindIcon: 'info',
				colorIcon: 'var(--epods--color-signal-info-icon)',
			};
	}
};

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { kind = 'info', theme, phantom = false, hideIcon, displayTitleOnTooltip, overrides, ...rest } = props;

	const [css] = useStyletron();

	const displayBlock = phantom || props.displayBlock;
	const _kind = theme || kind;
	const { kindIcon, colorIcon } = getKindIconAndColor(_kind);

	const title = !props.displayTitleOnTooltip ? props.title || AUTOMATIC_TITLES[kind] + ':' : '';

	const contentLength = (title ? title.length : 0) + props.text.length + (props.link ? props.link?.text?.length : 0);
	const limit = 150 - (title ? title.length : 0) - (props.link ? props.link?.text?.length : 0);
	let textToShow = props.text;

	if (contentLength > 150 && (!props.multiline || (props.multiline && !props.noEllipsis))) {
		textToShow = props.text.substring(0, limit) + '...';
	}

	const _overrides = overrides
		? mergeOverrides(customOverrides({ ...props, displayBlock, kind: _kind, phantom }), overrides)
		: customOverrides({ ...props, displayBlock, kind: _kind, phantom });

	return (
		<span className={css(props.displayBlock ? snackbarBaseStylesInline : snackbarBaseStyles)}>
			<div className={props.className}>
				<Toast ref={ref} {...rest} overrides={_overrides}>
					<div className={css(snackbarBodyStyle)}>
						{!hideIcon && (
							<div
								className={css(
									props.noEllipsis
										? { ...snackbarIconStyle, alignSelf: 'baseline' }
										: snackbarIconStyle,
								)}
							>
								{props.displayTitleOnTooltip || typeof props.text !== 'string' ? (
									<StatefulTooltip
										placement={'bottom'}
										ignoreBoundary
										content={props.title ?? AUTOMATIC_TITLES[kind]}
									>
										{kindIcon === 'error' ? (
											<FeedbackError tabindex="0" color={colorIcon} size={'28px'} />
										) : (
											<MIcon tabindex="0" icon={kindIcon} color={colorIcon} size={'24px'}></MIcon>
										)}
									</StatefulTooltip>
								) : (
									<>
										{kindIcon === 'error' ? (
											<FeedbackError color={colorIcon} size={'28px'} aria-hidden="true" />
										) : (
											<MIcon
												icon={kindIcon}
												color={colorIcon}
												size={'24px'}
												aria-hidden="true"
											></MIcon>
										)}
									</>
								)}
							</div>
						)}
						<div className={css(fluidBodyContentStyle)}>
							{typeof props.text == 'string' ? (
								<div className={css(props.multiline ? {} : fluidBodyStyle)}>
									{!props.displayTitleOnTooltip && (
										<span className={css(snackbarTitleStyle)}>{title}</span>
									)}
									{textToShow}
								</div>
							) : (
								<div>{props.text}</div>
							)}
						</div>
						<div className={css(staticBodyContentStyle)}>
							<div className={css(snackbarLinkStyle)}>
								{props.link && props.link.url && <Link href={props.link.url}>{props.link.text}</Link>}
								{props.link && props.link.action && (
									<Link onClick={props.link.action}>{props.link.text}</Link>
								)}
							</div>
						</div>
						{props.children}
					</div>
				</Toast>
			</div>
		</span>
	);
});
