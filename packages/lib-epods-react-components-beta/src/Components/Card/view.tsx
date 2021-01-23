import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ThemeProvider } from 'baseui';
import { Card as CardBW } from 'baseui/card';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { EpoCardGeneralStyles } from './styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps, IOpenInterface } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType & IOpenInterface) => {
	const dataProps: IOpenInterface = { ...props };
	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	const { allowed, displayMode, denied, ...rest } = props;
	const CardComponent = () => {
		const EpoCardTitle = () => {
			return (
				<div
					style={{
						paddingBottom: 'var(--epods--space-inset-m)',
						borderBottom: 'solid 1px #d8d8d8',
						display: 'flex',
					}}
				>
					<span
						style={{
							alignItems: 'center',
							display: 'flex',
						}}
					>
						{props.icon && <Icon icon={props.icon} for="button" />}
					</span>
					{props.title && (
						<h3 style={EpoCardGeneralStyles.cardHeaderTitleStyle(props.icon)}>{props.title}</h3>
					)}
				</div>
			);
		};

		return (
			<ThemeProvider theme={Theme}>
				<CardBW
					title={props.title}
					overrides={{
						Contents: {
							style: {
								marginTop: '0 !important',
								marginBottom: '0 !important',
								marginLeft: '0 !important',
								marginRight: '0 !important',
								paddingTop: '0 !important',
								paddingBottom: '0 !important',
								paddingLeft: '0 !important',
								paddingRight: '0 !important',
							},
						},
						Root: {
							style: EpoCardGeneralStyles.cardRootStyle(props),
							props: {
								id: props.id,
								...dataProps,
								className: props.spacing,
							},
						},
						Body: {
							style: {
								marginTop: '0 !important',
								marginBottom: '0 !important',
								marginLeft: '0 !important',
								marginRight: '0 !important',
								paddingTop: '0 !important',
								paddingBottom: '0 !important',
								paddingLeft: '0 !important',
								paddingRight: '0 !important',
							},
						},
						Action: {
							style: {
								marginTop: '0 !important',
								marginBottom: '0 !important',
								marginLeft: '0 !important',
								marginRight: '0 !important',
								paddingTop: '0 !important',
								paddingBottom: '0 !important',
								paddingLeft: '0 !important',
								paddingRight: '0 !important',
							},
						},
						Title: {
							style: { display: 'none' },
							component: EpoCardTitle,
						},
					}}
				>
					<main style={EpoCardGeneralStyles.cardBodyStyle}>
						<div
							style={{
								display: 'inline-block',
								width: props.image
									? 'calc(100% - var(--epods--space-inset-base-m) - var(--epods--card-img-size))'
									: '100%',
								minWidth: '100px',
								marginRight: props.image ? 'var(--epods--space-inset-base-m)' : '0',
							}}
						>
							{props.children}
						</div>
						{props.image && (
							<div
								style={{
									...EpoCardGeneralStyles.cardBodyImage,
									...{ backgroundImage: "url('" + props.image + "')" },
								}}
							/>
						)}
					</main>
					{props.action && (
						<footer style={EpoCardGeneralStyles.cardFooterStyle}>
							<Button
								allowed={allowed}
								denied={denied}
								displayMode={displayMode}
								theme="secondary"
								onClick={(e: any) => allowed && props.onAction && props.onAction(e)}
							>
								{props.action}
							</Button>
						</footer>
					)}
				</CardBW>
			</ThemeProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<CardComponent />
				</StyletronProvider>
			) : (
				<CardComponent />
			)}
		</>
	);
};

export default View;
