import React, { useState } from 'react';
import { StatefulTabs, Tabs, Tab } from 'baseui/tabs';
import { ThemeProvider } from 'baseui';

import { IDummyProps, ISmartState, IDummyPropsLite } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = IDummyPropsLite & withPermissionsProps;

const View = (props: EpoType) => {
	return (
		<ThemeProvider theme={Theme}>
			<StatefulTabs initialState={{ activeKey: '0' }} orientation={props?.orientation || 'horizontal'}>
				{props.items.map(item =>
					!item.allowed && props.displayMode === 1 ? null : (
						<Tab key={item.value} title={item.title} disabled={!item.allowed}>
							{item.allowed ? item.content : null}
						</Tab>
					),
				)}
			</StatefulTabs>
		</ThemeProvider>
	);
};

export default View;
