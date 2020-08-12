import React from 'react';
import { Tab } from 'baseui/tabs-motion';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { tabStyles } from './styles';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const { overrides, children, ...rest } = props;

	return (
		<ThemeProvider theme={Theme}>
			return (
			<Tab
				{...rest}
				overrides={{
					TabPanel: {
						style: () => {
							return {};
						},
					},
					Tab: {
						style: () => {
							return {
								...tabStyles(false),
							};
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
