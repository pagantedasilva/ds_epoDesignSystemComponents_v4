import React from 'react';
import { Drawer as DrawerBW } from 'baseui/drawer';
import { BaseProvider, styled } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { title } from '../Sidebar/styles';

type EpoType = IDummyProps;
export const View = (props: EpoType) => {
	const {maintitle, subtitle, ...rest} = props;
	return (
		<DrawerBW
			{...rest}
			overrides={overrides(props)}
		>
			{maintitle && <DrawerTitleView>{maintitle}</DrawerTitleView>}
			{subtitle && <DrawerSubtitleView>{subtitle}</DrawerSubtitleView>}
			{props.children}
		</DrawerBW>
	);
};


export const DrawerTitleView = styled('h1', ({ $theme }: any) => {
	console.log($theme);
	return {
		fontSize: "28px",
		fontStyle: "normal",
		fontFamily: 'var(--epods--font-secondary-bold)',
		lineHeight: "42px",
		letterSpacing: "0px",
		textAlign: "left",
		marginBottom: "0px",
		marginTop: "0px",
		  
		["@media screen and (min-width: 1921px)"]: {
			fontSize: "32px",
			lineHeight: "50px",
		}
	}
}); 

export const DrawerSubtitleView = styled('h2', ({ $theme }) => {
	return {		
		fontSize: "24px",
		fontStyle: "normal",
		fontFamily: 'var(--epods--font-secondary-semibold)',
		lineHeight: "30px",
		letterSpacing: "0px",
		textAlign: "left",
		marginBottom: "0px",
		marginTop: "0px",
		  
		["@media screen and (min-width: 1921px)"]: {
			fontSize: "28px",
			lineHeight: "36px",
		}
	}
}); 