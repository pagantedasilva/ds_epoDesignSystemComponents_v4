import React from 'react';
import { Tab } from 'baseui/tabs-motion';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { tabStyles } from './styles';
import { Button } from 'components/button';
import { Icon } from 'components/icon';
import './styles.scss';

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
				overrides={{
					TabPanel: {},
					Tab: {
					  style: () => {
						return { 
						  // TODO: not working in the current BaseWeb version
						  // once it is done remove styles.scss
						};
					  }
					}
				}}
			>
				{props.allowed ? children : null}
			</Tab>
			);
		</ThemeProvider>
	);
};

export default View;
