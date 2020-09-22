import React from 'react';
import { Tab } from 'baseui/tabs-motion';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { tabStyles } from './styles';
import { Button } from 'components/button';
import { Icon } from 'components/icon';

type EpoType = IDummyProps & withPermissionsProps;

const TabButton = (props: any) => {
	return (<Button theme="tab" {...props}></Button>)
}

const View = (props: EpoType) => {
	const { overrides, children, ...rest } = props;

	return (
		<ThemeProvider theme={Theme}>
			return (
			<Tab
				{...rest}
				artwork={'asdfasdf'}
				overrides={{
					TabPanel: {
						style: () => {
							return {
								color: 'red'
							};
						},
					},
					Tab: {
						style: () => {
							return {
								...tabStyles(false),
								color: 'red'
							};
						},
						
						props: {
							overrides: {
								Root: {
									style: () => {
										return {
											color: 'red'
										};
									},
								},
							},
						},
					},
				}}
			>
				{props.allowed ? children : null}
			</Tab>
			);
		</ThemeProvider>
	);
};

export default View;
