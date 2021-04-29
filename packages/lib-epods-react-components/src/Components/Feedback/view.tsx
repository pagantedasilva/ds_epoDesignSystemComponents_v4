import React from 'react';
import { useStyletron } from 'baseui';
import { Toast } from 'baseui/toast';
import { Link } from '../Link';
import { Icon, MIcon } from '../Icon';
import {
	snackbarLinkStyle,
	snackbarIconStyle,
	snackbarBodyStyle,
	snackbarTitleStyle,
	fluidBodyContentStyle,
	fluidBodyStyle,
	staticBodyContentStyle,
} from './styles';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { StatefulTooltip, Tooltip } from '../Tooltip';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const [css] = useStyletron();
	let kindIcon = 'info';
	let colorIcon = 'var(--epods--color-blue-900)';

	if (props.kind === 'positive') {
		kindIcon = 'check';
		colorIcon = 'var(--epods--color-lightgreen-900)';
	}

	if (props.kind === 'warning') {
		kindIcon = props.kind;
		colorIcon = 'var(--epods--color-amber-900)';
	}

	if (props.kind === 'negative') {
		kindIcon = 'error';
		colorIcon = 'var(--epods--color-deeporange-900)';
	}

	const { tooltip, ...rest } = props;

	const automaticTitle =
		props.kind === 'info'
			? 'Information'
			: props.kind === 'negative'
			? 'Error'
			: props.kind === 'positive'
			? 'Success'
			: props.kind === 'warning'
			? 'Warning'
			: undefined;

	let title = props.title || automaticTitle;
	if (!tooltip && automaticTitle) {
		title += ': ';
	}

	const contentLength = (title ? title.length : 0) + props.text.length + (props.link ? props.link?.text?.length : 0);
	const limit = 150 - (title ? title.length : 0) - (props.link ? props.link?.text?.length : 0);
	let textToShow = props.text;
	if (contentLength > 150) {
		textToShow = props.text.substring(0, limit) + '';
	}

	return (
		<span style={{ display: 'inline-block', maxWidth: '100%' }}>
			<div className={props.className}>
				<Toast {...rest} overrides={overrides(props) as any}>
					<div className={css(snackbarBodyStyle)}>
						<div className={css(snackbarIconStyle)}>
							{tooltip ? (
								<Tooltip content={title}>
									<span>
										<MIcon
											icon={kindIcon}
											color={colorIcon}
											size={'24px'}
											tabIndex={0}
											// The icon is decorative as the error message
											// includes the error type
											aria-hidden="true"
										></MIcon>
									</span>
								</Tooltip>
							) : (
								<MIcon
									icon={kindIcon}
									color={colorIcon}
									size={'24px'}
									// The icon is decorative as the error message
									// includes the error type
									aria-hidden="true"
								></MIcon>
							)}
						</div>
						<div className={css(fluidBodyContentStyle)}>
							<div className={css(fluidBodyStyle)}>
								{!tooltip && <span className={css(snackbarTitleStyle)}>{title}</span>}
								{textToShow}
							</div>
						</div>
						<div className={css(staticBodyContentStyle)}>
							{props.link && props.link.url && !props.link.action && (
								<div className={css(snackbarLinkStyle)}>
									<Link href={props.link.url}>{props.link.text}</Link>
								</div>
							)}
							{props.link && props.link.action && (
								<div className={css(snackbarLinkStyle)}>
									<Link onClick={props.link.action}>{props.link.text}</Link>
								</div>
							)}
						</div>
						{props.children}
					</div>
				</Toast>
			</div>
		</span>
	);
};
