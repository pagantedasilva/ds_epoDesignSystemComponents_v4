import React from 'react';
import { Tabs, Tab } from 'baseui/tabs-motion';
import { ThemeProvider } from 'baseui';
import { IDummyPropsLite } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { Button } from '../../components/button';
import { tabHighlightStyles, tabBorderStyles, tabListStyles, tabStyles } from './styles';

type EpoType = IDummyPropsLite & withPermissionsProps;

const View = (props: EpoType) => {
	const [activeKey, setActiveKey] = React.useState<React.Key>(0);
	console.log(activeKey);

	const { orientation = 'horizontal', fill = 'default', ...rest } = props;

	return (
		<ThemeProvider theme={Theme}>
			<div style={{ display: 'flex' }}>
				{/* TODO: Arrow Button*/}
				{/* {orientation === 'vertical' ? null : (
					<div>
						<Button
							onClick={() => {
								setActiveKey(+activeKey === 0 ? props.items.length - 1 : +activeKey - 1);
							}}
							iconBefore="chevron_left"
							theme="tertiary large"
						></Button>
					</div>
				)} */}
				<div style={{ flex: '1 1 auto', overflow: 'hidden' }}>
					<Tabs
						activeKey={activeKey}
						onChange={({ activeKey }) => setActiveKey(activeKey)}
						orientation={orientation}
						fill={fill}
						{...rest}
						overrides={{
							TabBorder: {
								style: () => {
									return {
										...tabBorderStyles(props),
									};
								},
							},
							TabHighlight: {
								style: () => {
									return {
										...tabHighlightStyles(props),
									} as {};
								},
							},
							TabList: {
								style: () => {
									return {
										...tabListStyles(),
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
													...tabStyles($active),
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
				</div>
				{/* TODO: Arrow Button*/}
				{/* {orientation === 'vertical' ? null : (
					<div>
						<Button
							onClick={() => {
								setActiveKey(+activeKey === props.items.length - 1 ? 0 : +activeKey + 1);
							}}
							iconBefore="chevron_right"
							theme="tertiary large"
						></Button>
					</div>
				)} */}
			</div>
		</ThemeProvider>
	);
};

export default View;
