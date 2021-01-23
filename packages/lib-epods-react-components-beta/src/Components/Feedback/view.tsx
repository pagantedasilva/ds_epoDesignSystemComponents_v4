import React from 'react';
import { BaseProvider, useStyletron } from 'baseui';
import { Toast } from 'baseui/toast';
import { Link } from '../Link';
import { Icon } from '../Icon';
import { Provider as StyletronProvider } from 'styletron-react';

import {
	snackbarBaseStyle,
	snackbarCloseStyle,
	snackbarLinkStyle,
	snackbarIconStyle,
	snackbarBodyStyle,
	snackbarTitleStyle,
	fluidBodyContentStyle,
	fluidBodyStyle,
	staticBodyContentStyle,
} from './styles';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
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

	const { allowed, displayMode, denied } = props;

	const automaticTitle = props.kind === 'info'
		? 'Information:'
		: props.kind === 'negative'
			? 'Error:'
			: props.kind === 'positive'
				? 'Success:'
				: props.kind === 'warning'
					? 'Warning:'
					: ' '

	const title = props.title || automaticTitle;

	const contentLength =
		(title ? title.length : 0) + props.text.length + (props.link ? props.link?.text?.length : 0);
	const limit = 150 - (title ? title.length : 0) - (props.link ? props.link?.text?.length : 0);
	let textToShow = props.text;
	if (contentLength > 150) {
		textToShow = props.text.substring(0, limit) + '';
	}

	const FeedbackComponent = () => {
		const [css, theme] = useStyletron();
		return (
			<span style={{ display: 'inline-block', maxWidth: '100%' }}>
				<BaseProvider theme={Theme}>
					<div className={props.spacing}>
						<Toast
							{...props}
							overrides={{
								Body: {
									style: ({ $theme }) => {
										return {
											...snackbarBaseStyle(props.kind, $theme),
										};
									},
									props: {
										'data-epo': 'epo-feedback',
									},
								},
								CloseIcon: {
									style: snackbarCloseStyle,
								},
								InnerContainer: {
									style: () => {
										return {
											overflow: 'hidden',
										};
									},
								},
							}}
						>
							<div className={css(snackbarBodyStyle)}>
								<div className={css(snackbarIconStyle)}>
									<Icon icon={kindIcon} color={colorIcon}></Icon>
								</div>
								<div className={css(fluidBodyContentStyle)}>
									<div className={css(fluidBodyStyle)}>
										<span className={css(snackbarTitleStyle)}>
											{title}
										</span>
										{textToShow}
									</div>
								</div>
								<div className={css(staticBodyContentStyle)}>
									{props.link &&
										props.link.url &&
										!props.link.action &&
										(props.displayMode === 2 && props.allowed === false ? null : (
											<div className={css(snackbarLinkStyle)}>
												<Link
													url={props.link.url}
													allowed={allowed}
													displayMode={displayMode}
													denied={denied}
												>
													{props.link.text}
												</Link>
											</div>
										))}
									{props.link &&
										props.link.action &&
										(props.displayMode === 2 && props.allowed === false ? null : (
											<div className={css(snackbarLinkStyle)}>
												<Link
													onClick={props.link.action}
													allowed={allowed}
													displayMode={displayMode}
													denied={denied}
												>
													{props.link.text}
												</Link>
											</div>
										))}
								</div>
							</div>
						</Toast>
					</div>
				</BaseProvider>
			</span>
		);
	};
	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<FeedbackComponent />
				</StyletronProvider>
			) : (
					<FeedbackComponent />
				)}
		</>
	);
};

export default View;
