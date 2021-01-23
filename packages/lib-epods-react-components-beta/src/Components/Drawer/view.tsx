import React from 'react';
import { Drawer as DrawerBW } from 'baseui/drawer';
import { BaseProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { drawerCloseStyle, drawerBodyStyle } from './styles';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType) => {
	// TODO: place it in other file
	const createTitle = () => {
		if (props.title) {
			if (props.mainMenu) {
				return (
					<h4
						style={{
							marginLeft: '40px',
							marginBottom: 'var(--epods--space-inset-m)',
							marginTop: 'var(--epods--space-inset-xs)',
						}}
					>
						{props.title ? props.title : '&nbsp;'}
					</h4>
				);
			} else {
				return (
					<h2
						style={{
							marginBottom: 'var(--epods--space-inset-m)',
							marginTop: 'var(--epods--space-inset-xs)',
						}}
					>
						{props.title ? props.title : '&nbsp;'}
					</h2>
				);
			}
		}
		return (
			<div
				style={{
					height: 'calc(var(--epods--space-inset-xs) + var(--epods--line-height-h2))',
					width: '1px',
					color: 'transparent',
				}}
			></div>
		);
	};
	const DrawerComponent = () => {
		return (
			<BaseProvider theme={Theme}>
				<DrawerBW
					{...props}
					overrides={{
						Close: {
							style: drawerCloseStyle(props) as {},
						},
						DrawerBody: {
							style: drawerBodyStyle,
						},
						Root: {
							style: {
								zIndex: 99,
							},
						},
					}}
				>
					{createTitle()}
					{props.children}
				</DrawerBW>
			</BaseProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<DrawerComponent />
				</StyletronProvider>
			) : (
				<DrawerComponent />
			)}
		</>
	);
};

export default View;
