import React, { useEffect } from 'react';
import { Tabs } from 'baseui/tabs-motion';
import { useStyletron, ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { Tab } from '../../components/tab-motion';
import {
	tabHighlightStyles,
	tabBorderStyles,
	tabListStyles,
	IconContainerLeft,
	IconContainerRight,
	iconContainerButton,
} from './styles';
import { Icon } from '../icon';
import './styles.scss';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const [activeKey, setActiveKey] = React.useState<React.Key>(0);
	const { orientation = 'horizontal', fill = 'default', initTab, ...rest } = props;
	const [useCss] = useStyletron();

	useEffect(() => {
		setActiveKey(initTab || 0);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	return (
		<ThemeProvider theme={Theme}>
			<div style={{ position: 'relative' }} className={props.spacing}>
				{orientation === 'vertical'
					? null
					: props.arrows && (
							<IconContainerLeft>
								<button
									className={useCss(iconContainerButton)}
									onClick={() => {
										//TODO: setActiveKey(+activeKey === 0 ? props.items.length - 1 : +activeKey - 1);
										setActiveKey(+activeKey === 0 ? activeKey : +activeKey - 1);
									}}
								>
									<Icon icon="chevron_left" />
								</button>
							</IconContainerLeft>
					  )}
				<div>
					<Tabs
						activeKey={activeKey}
						onChange={({ activeKey }) => setActiveKey(activeKey)}
						orientation={orientation}
						fill={fill}
						{...rest}
						overrides={{
							Root: {
								style: () => {
									return {};
								},
							},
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
										...tabListStyles(props),
									};
								},
							},
						}}
					>
						{props.items &&
							props.items.map((item, index) => {
								const $active = index == activeKey;

								return (
									<Tab key={item.value} title={item.title}>
										{item.allowed === false ? null : item.content}
									</Tab>
								);
							})}
						{!props.items && props.children}
					</Tabs>
				</div>

				{orientation === 'vertical'
					? null
					: props.arrows && (
							<IconContainerRight>
								<button
									style={iconContainerButton}
									onClick={() => {
										//TODO: setActiveKey(+activeKey === 0 ? props.items.length - 1 : +activeKey - 1);
										setActiveKey(+activeKey + 1);
									}}
								>
									<Icon icon="chevron_right" />
								</button>
							</IconContainerRight>
					  )}
			</div>
		</ThemeProvider>
	);
};

export default View;
