import React, { useState } from 'react';
import { StatefulTabs, Tabs, Tab } from 'baseui/tabs-motion';
import { ThemeProvider, createTheme, lightThemePrimitives } from 'baseui';

import { IDummyProps, ISmartState, IDummyPropsLite } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = IDummyPropsLite & withPermissionsProps;

const View = (props: EpoType) => {
	const [activeKey, setActiveKey] = React.useState<React.Key>(0);
	return (
		<ThemeProvider theme={Theme}>
			<Tabs
				activeKey={activeKey}
				onChange={({ activeKey }) => setActiveKey(activeKey)}
				orientation={props?.orientation || 'vertical'}
				fill={props?.fill || 'default'}
				disabled={props?.disabled}
				overrides={{
					TabBorder: {
						style: () => {
							return {
								height: props?.orientation === 'vertical' ? 'inherit' : '1px',
								width: props?.orientation === 'vertical' ? '1px' : 'inherit',
							};
						},
					},
					TabHighlight: {
						style: () => {
							return {
								background: 'transparent',
								':after': {
									content: '""',
									display: 'block',
									maxHeight: '25px',
									height: props?.orientation === 'vertical' ? '100%' : '2px',
									borderRadius: props?.orientation === 'vertical' ? '4px 0 0 4px' : '4px 4px 0 0',
									maxWidth: '47px',
									width: props?.orientation === 'vertical' ? '2px' : '100%',
									position: 'absolute',
									background: 'var(--epods--color-primary)',
									margin: '0 auto',
									left: props?.orientation === 'vertical' ? '0' : '50%',
									transform: 'translate(-50%, 50%)',
									bottom: props?.orientation === 'vertical' ? '50%' : '0',
								},
							};
						},
					},
					TabList: {
						style: () => {
							return {
								marginBottom: '0px',
							};
						},
					},
				}}
			>
				{props.items.map((item, index) => {
					const $active = index == activeKey;

					return (
						<Tab
							key={item.value}
							title={item.title}
							overrides={{
								Tab: {
									style: () => {
										return {
											color: $active
												? 'var(--epods--color-primary)'
												: 'var(--epods--color-black)',
										};
									},
								},
							}}
						>
							{item.allowed ? item.content : null}
						</Tab>
					);
				})}
			</Tabs>
		</ThemeProvider>
	);
};

export default View;
