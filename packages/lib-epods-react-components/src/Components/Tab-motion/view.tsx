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
export const View = (props: EpoType) => {
	const { children, ...rest } = props;
	console.log('tag-args', props);
	return (
		<Tab
			{...rest}
			overrides={{
				Tab: {
					style: ({ ...args }) => {
						return {};
					},
					props: { 'data-test': 'manu' },
					// TODO: not working in the current BaseWeb version
					// once it is done remove styles.scss
					component: Link,
				},
			}}
		>
			{props.allowed ? children : null}
		</Tab>
	);
};
