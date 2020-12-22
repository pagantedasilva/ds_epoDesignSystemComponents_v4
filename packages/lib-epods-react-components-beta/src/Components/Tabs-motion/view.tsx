import React, { useEffect } from 'react';
import { Tabs } from 'baseui/tabs-motion';
import { BaseProvider, useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/index';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Tab } from '../Tab-motion';

import {
	tabHighlightStyles,
	tabBorderStyles,
	tabListStyles,
	iconContainerButton,
	tabRootStyles,
	IconContainerF,
	tabWrapperStyles,
} from './styles';
import { Icon } from '../Icon';
import { StyleObject } from 'styletron-react';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const colorIconDefault = 'var(--epods--color-brand-blue)';
	const colorIconActive = 'var(--epods--color-bluegrey-700)';
	const [activeKey, setActiveKey] = React.useState<React.Key>(0);
	const [colorIconLeft, setColorIconLeft] = React.useState<React.Key>(colorIconDefault);
	const [colorIconRight, setColorIconRight] = React.useState<React.Key>(colorIconDefault);
	const { orientation = 'horizontal', fill = 'default', initTab, reverse, ...rest } = props;
	const IconRight = IconContainerF(props, 'right');
	const IconLeft = IconContainerF(props, 'left');
	const [css] = useStyletron();

	useEffect(() => {
		let defaultInitTab = 1;
		if (props.items) {
			defaultInitTab = 0;
		}

		setActiveKey(initTab || defaultInitTab);
	}, [initTab, props.items]);

	useEffect(() => {
		props.initTab && setActiveKey(props.initTab);
	}, [props.initTab]);

	const getMax = () => {
		let max = 0;
		if (props.items) {
			max = props.items.length - 1;
		} else {
			for (const child in props.children as any) {
				max++;
			}
		}
		return max;
	};

	return (
		<BaseProvider theme={Theme}>
			<div className={`${css(tabWrapperStyles(props))} ${props.spacing}`}>
				{orientation === 'vertical'
					? null
					: props.arrows && (
							<IconLeft>
								<button
									aria-label={'Scroll left'}
									tabIndex={0}
									onMouseEnter={() => setColorIconLeft(colorIconActive)}
									onMouseLeave={() => setColorIconLeft(colorIconDefault)}
									className={css(iconContainerButton)}
									onClick={() => {
										setActiveKey(+activeKey === 1 ? getMax() : +activeKey - 1);
									}}
								>
									<Icon size="24px" color={colorIconLeft} icon="chevron_left" />
								</button>
							</IconLeft>
					  )}
				<Tabs
					activeKey={activeKey}
					onChange={({ activeKey }) => setActiveKey(activeKey)}
					orientation={orientation}
					fill={fill}
					{...rest}
					overrides={{
						Root: {
							style: () => {
								return {
									...tabRootStyles(!!reverse, orientation),
								} as StyleObject;
							},
							props: {
								'data-epo': 'epo-tabs',
							},
						},
						TabBorder: {
							style: tabBorderStyles(props),
						},
						TabHighlight: {
							style: () => {
								return {
									...tabHighlightStyles(props),
								} as StyleObject;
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
						props.items.map((item: any, index: number) => { // TODO: new interface for Item
							index == activeKey;
							return (
								<Tab key={item.value} title={item.title}>
									{item.allowed === false ? null : item.content}
								</Tab>
							);
						})}
					{!props.items && props.children}
				</Tabs>
				{orientation === 'vertical'
					? null
					: props.arrows && (
							<IconRight reverse>
								<button
									aria-label={'Scroll right'}
									tabIndex={0}
									onMouseEnter={() => setColorIconRight(colorIconActive)}
									onMouseLeave={() => setColorIconRight(colorIconDefault)}
									style={iconContainerButton}
									onClick={() => {
										setActiveKey(+activeKey === getMax() ? 1 : +activeKey + 1);
									}}
								>
									<Icon
										size={'var(--epods--icon-size-medium)'}
										color={colorIconRight}
										icon="chevron_right"
									/>
								</button>
							</IconRight>
					  )}
			</div>
		</BaseProvider>
	);
};

export default View;
