import React from 'react';
//import { TabProps, Tab, Tabs } from 'baseui/tabs';
import { Tab } from 'baseui/tabs-motion';
import { ThemeProvider, useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/index';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import './styles.scss';
import { Link } from '../Link';

type EpoType = IDummyProps & withPermissionsProps;

//TODO: remove/refactor this component tab-motion render issue without tabs */
export const View = React.forwardRef((props: EpoType, ref: any) => {
	const { children, ...rest } = props;
	return (
		<Tab
			{...rest}
			// ref={ref}  // TODO : not accepted review on the next version
			overrides={{
				Tab: {
					style: ({ ...args }) => {
						return {};
					},
					// TODO: not working in the current BaseWeb version
					// once it is done remove styles.scss
					component: Link,
				},
			}}
		>
			{props.allowed ? children : null}
		</Tab>
	);
});
