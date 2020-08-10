import React from 'react';
import { Tabs, Tab } from 'baseui/tabs-motion';
import { ThemeProvider } from 'baseui';
import { IDummyPropsLite } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { Button } from '../../components/button';

type EpoType = IDummyPropsLite & withPermissionsProps;

const View = (props: EpoType) => {
	const [activeKey, setActiveKey] = React.useState<React.Key>(0);
	console.log(activeKey);
	return (
		<ThemeProvider theme={Theme}>
			<div style={{ display: 'flex' }}>
				{props?.orientation === 'vertical' ? null : (
					<Button
						onClick={() => {
							setActiveKey(+activeKey === 0 ? props.items.length - 1 : +activeKey - 1);
						}}
						iconBefore="chevron_left"
						theme="tertiary large"
					></Button>
				)}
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
												':hover': { color: 'var(--epods--color-primary)' },
												// maxWidth: '70px',
												// whiteSpace: 'nowrap',
												// overflow: 'hidden',
												// textOverflow: 'ellipsis',
												// textAlign: 'left',
												// justifyContent: 'end',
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
				{props?.orientation === 'vertical' ? null : (
					<Button
						onClick={() => {
							setActiveKey(+activeKey === props.items.length - 1 ? 0 : +activeKey + 1);
						}}
						iconBefore="chevron_right"
						theme="tertiary large"
					></Button>
				)}
			</div>
		</ThemeProvider>
	);
};

export default View;
