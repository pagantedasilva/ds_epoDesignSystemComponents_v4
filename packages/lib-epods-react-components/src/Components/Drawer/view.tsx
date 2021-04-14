import React from 'react';
import { Drawer as DrawerBW } from 'baseui/drawer';
import { styled } from 'baseui';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { drawerTitlesText } from './styles';
import { StyleObject } from 'styletron-react';
import { useStyletron } from '../../Themes';

type EpoType = IDummyProps;
export const View = (props: EpoType) => {
	const { maintitle, subtitle, ...rest } = props;
	const [css, theme] = useStyletron();
	return (
		<DrawerBW {...rest} overrides={overrides(props, theme, css)}>
			{maintitle && <DrawerTitleView>{maintitle}</DrawerTitleView>}
			{subtitle && <DrawerSubtitleView>{subtitle}</DrawerSubtitleView>}
			{props.children}
		</DrawerBW>
	);
};

export const DrawerTitleView = styled('h1', () => {
	return drawerTitlesText('h1') as StyleObject;
});

export const DrawerSubtitleView = styled('h2', () => {
	return drawerTitlesText('h2') as StyleObject;
});
