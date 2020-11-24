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
	iconContainerButton,
	tabRootStyles,
	IconContainerF,
} from './styles';
import { Icon } from '../icon';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const [activeKey, setActiveKey] = React.useState<React.Key>(0);
	const [colorIconLeft, setColorIconLeft] = React.useState<React.Key>('rgba(28, 46, 69, 0.61)');
	const [colorIconRight, setColorIconRight] = React.useState<React.Key>('rgba(28, 46, 69, 0.61)');
	const { orientation = 'horizontal', fill = 'default', initTab, reverse, ...rest } = props;
	const [useCss] = useStyletron();
	const [css, theme]: any = useStyletron();
	const IconRight = IconContainerF(props, 'right');
	const IconLeft = IconContainerF(props, 'left');

	useEffect(() => {
		let defaultInitTab = 1;
		if (props.items) {
			defaultInitTab = 0;
		}

		setActiveKey(initTab || defaultInitTab);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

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
		<ThemeProvider theme={Theme}>
			<div style={{ position: 'relative' }} className={props.spacing}>
				{orientation === 'vertical'
					? null
					: props.arrows && (
							<IconLeft>
								<button
									tabIndex={0}
									role="button"
									onMouseEnter={() => setColorIconLeft(theme.colors.tabColorHover)}
									onMouseLeave={() => setColorIconLeft(theme.colors.tabColor)}
									className={css(iconContainerButton)}
									onClick={() => {
										console.log('activekey :: ', ' ' + getMax(), ' ' + activeKey);
										setActiveKey(+activeKey === 1 ? getMax() : +activeKey - 1);
									}}
								>
									<Icon size={theme.colors.iconSizeM} color={colorIconLeft} icon="chevron_left" />
								</button>
							</IconLeft>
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
								style: ({ $theme }) => {
									return {
										...tabRootStyles(!!reverse, orientation, $theme),
									} as any;
								},
							},
							TabBorder: {
								style: ({ $theme }) => {
									return {
										...tabBorderStyles(props, $theme),
									};
								},
							},
							TabHighlight: {
								style: ({ $theme }) => {
									return {
										...tabHighlightStyles(props, $theme),
									} as {};
								},
							},
							TabList: {
								style: ({ $theme }) => {
									return {
										...tabListStyles(props, $theme),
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
							<IconRight reverse>
								<button
									tabIndex={0}
									role="button"
									onMouseEnter={() => setColorIconRight('#1C3554')}
									onMouseLeave={() => setColorIconRight('rgba(28, 46, 69, 0.61)')}
									style={iconContainerButton}
									onClick={() => {
										console.log('activekey :: ', ' ' + getMax(), ' ' + activeKey);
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
		</ThemeProvider>
	);
};

export default View;
