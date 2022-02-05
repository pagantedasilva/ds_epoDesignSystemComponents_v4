import React from 'react';
import { useStyletron } from 'baseui';
import { Toast, ToastOverrides } from 'baseui/toast';
import { Link } from '../Link';
import { MIcon } from '../Icon';
import {
	snackbarBaseStyles,
	snackbarLinkStyle,
	snackbarIconStyle,
	snackbarBodyStyle,
	snackbarTitleStyle,
	fluidBodyContentStyle,
	fluidBodyStyle,
	staticBodyContentStyle,
	snackbarBaseStylesInline,
} from './styles';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { StatefulTooltip, Tooltip } from '../Tooltip';
import { mergeOverrides } from 'baseui';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { kind = 'info', displayTitleOnTooltip, overrides, ...rest } = props;

	const [css] = useStyletron();
	let kindIcon = 'info';
	let colorIcon = 'var(--epods--color-signal-info-icon)';

	if (kind === 'positive') {
		kindIcon = 'check';
		colorIcon = 'var(--epods--color-signal-success-icon)';
	}

	if (kind === 'warning') {
		kindIcon = kind;
		colorIcon = 'var(--epods--color-signal-warning-icon)';
	}

	if (kind === 'negative') {
		kindIcon = 'error';
		colorIcon = 'var(--epods--color-signal-error-icon)';
	}

	const automaticTitles: any = {
		info: 'Information',
		positive: 'Success',
		warning: 'Warning',
		negative: 'Error',
	};

	const title = !props.displayTitleOnTooltip ? props.title || automaticTitles[kind] + ':' : '';

	const contentLength = (title ? title.length : 0) + props.text.length + (props.link ? props.link?.text?.length : 0);
	const limit = 150 - (title ? title.length : 0) - (props.link ? props.link?.text?.length : 0);
	let textToShow = props.text;
	if (contentLength > 150) {
		textToShow = props.text.substring(0, limit) + '...';
	}

	const _overrides = overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)

	return (
		<span className={css(props.displayBlock ? snackbarBaseStylesInline : snackbarBaseStyles)}>
			<div className={props.className}>
				<Toast
					ref={ref}
					{...rest}
					overrides={
						_overrides
					}
				>
					<div className={css(snackbarBodyStyle)}>
						<div
							className={css(
								props.noEllipsis ? { ...snackbarIconStyle, alignSelf: 'baseline' } : snackbarIconStyle,
							)}
						>
							{!props.hideIcon && props.displayTitleOnTooltip && (
								<StatefulTooltip
									placement={'bottom'}
									ignoreBoundary
									content={props.title || automaticTitles[kind]} // TODO: review v.3 confirm the tooltip is above of the feedback box
								>
									<MIcon tabindex="0" icon={kindIcon} color={colorIcon} size={'24px'}></MIcon>
								</StatefulTooltip>
							)}
							{!props.hideIcon && !props.displayTitleOnTooltip && (
								<MIcon icon={kindIcon} color={colorIcon} size={'24px'} aria-hidden="true"></MIcon>
							)}
						</div>
						<div className={css(fluidBodyContentStyle)}>
							<div className={css(props.noEllipsis ? {} : fluidBodyStyle)}>
								{!props.displayTitleOnTooltip && (
									<span className={css(snackbarTitleStyle)}>{title}</span>
								)}
								{textToShow}
							</div>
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
