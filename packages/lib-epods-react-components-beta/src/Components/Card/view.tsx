import React from 'react';
import { ThemeProvider } from 'baseui';
import { Card as CardBW } from 'baseui/card';
import { Button } from '../Button';
import { EpoCardGeneralStyles } from './styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;
export const View = (props: EpoType) => {
	const dataProps: any = { ...props };
	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	const { allowed, displayMode, denied, ...rest } = props;
	const CardComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
				<CardBW
					title={props.title}
					overrides={overrides(props, dataProps)}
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
								// allowed={allowed} // TODO: use te withPermission HOC to create a conditional button
								// denied={denied}
								// displayMode={displayMode}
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

	return (<CardComponent />);
};
