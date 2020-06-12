import React from 'react';
import { Drawer as DrawerBW } from 'baseui/drawer';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { drawerCloseStyle, drawerBodyStyle } from './styles';
import { Theme } from '../../themes/epo/index';
import matching from './drawerCore';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType) => {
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
		const newProps = matching(props);

		return (
			<ThemeProvider theme={Theme}>
				<DrawerBW
					{...newProps}
					overrides={{
						Backdrop: {},
						Close: {
							style: drawerCloseStyle(props),
							//component: () => (<button aria-label="Close" style={{background: "transparent", border: "0"}} ><Icon icon="apps" /></button>)
						},
						DrawerBody: {
							style: drawerBodyStyle,
						},
						Root: {
							style: {
								zIndex: '99',
							},
						},
					}}
				>
					{createTitle()}
					{props.children}
				</DrawerBW>
			</ThemeProvider>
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
