import React from 'react';
import { Tab, Tabs } from 'baseui/tabs';
import { ThemeProvider, useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/index';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import './styles.scss';

type EpoType = IDummyProps & withPermissionsProps;

//TODO: remove/refactor this component tab-motion render issue without tabs */
const View = (props: EpoType) => {
	const { children, ...rest } = props;
	return (
		<ThemeProvider theme={Theme}>
			{/* //TODO: tabs is needed to render properly the component */}
			<Tabs>
				<Tab
					{...rest}
					overrides={{
						Tab: {
							// TODO: not working in the current BaseWeb version
							// once it is done remove styles.scss
						},
					}}
				>
					{props.allowed ? children : null}
				</Tab>
			</Tabs>
		</ThemeProvider>
	);
};

export default View;
