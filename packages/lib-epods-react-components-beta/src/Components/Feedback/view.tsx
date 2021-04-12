import React from 'react';
import { useStyletron } from 'baseui';
import { Toast } from 'baseui/toast';
import { Link } from '../Link';
import { MIcon } from '../Icon';
import { StatefulTooltip } from '../Tooltip';
import {
	snackbarBaseStyles,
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

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: IDummyProps) => {
	const { kind = 'info' } = props;

	const [css] = useStyletron();
	let kindIcon = 'info';
	let colorIcon = 'var(--epods--color-blue-900)';

	if (kind === 'positive') {
		kindIcon = 'check';
		colorIcon = 'var(--epods--color-lightgreen-900)';
	}

	if (kind === 'warning') {
		kindIcon = kind;
		colorIcon = 'var(--epods--color-amber-900)';
	}

	if (kind === 'negative') {
		kindIcon = 'error';
		colorIcon = 'var(--epods--color-deeporange-900)';
	}

	const automaticTitle =
		kind === 'info'
			? 'Information'
			: kind === 'negative'
			? 'Error'
			: kind === 'positive'
			? 'Success'
			: kind === 'warning'
			? 'Warning'
			: ' ';

	const title = !props.hiddenTitle ? props.title || automaticTitle + ':' : '';

	const contentLength = (title ? title.length : 0) + props.text.length + (props.link ? props.link?.text?.length : 0);
	const limit = 150 - (title ? title.length : 0) - (props.link ? props.link?.text?.length : 0);
	let textToShow = props.text;
	if (contentLength > 150) {
		textToShow = props.text.substring(0, limit) + '';
	}

	return (
		<span className={css(snackbarBaseStyles)}>
			<div className={props.className}>
				<Toast {...props} overrides={overrides(props) as any}>
					<div className={css(snackbarBodyStyle)}>
						<div className={css(snackbarIconStyle)}>
							{props.tooltipTitle ? (
								<StatefulTooltip position={'bottom'} content={props.title || automaticTitle}>
									<span>
										<MIcon
											tabindex="1"
											icon={kindIcon}
											color={colorIcon}
											size={'24px'}
											aria-hidden="true"
										></MIcon>
									</span>
								</StatefulTooltip>
							) : (
								<MIcon icon={kindIcon} color={colorIcon} size={'24px'} aria-hidden="true"></MIcon>
							)}
						</div>
						<div className={css(fluidBodyContentStyle)}>
							<div className={css(fluidBodyStyle)}>
								<span className={css(snackbarTitleStyle)}>{title}</span>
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
