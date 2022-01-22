import React, { useEffect } from 'react';
import { Tabs, Tab } from 'baseui/tabs-motion';
import { mergeOverrides, useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
// import { Tab } from '../Tab-motion';
import { iconContainerButton, IconContainerF, tabWrapperStyles, tabsSizes } from './styles';
import { MIcon } from '../Icon';
import { overrides as customOverrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View = React.forwardRef((props: EpoType, ref: any) => {
	const colorIconDefault = 'var(--epods--color-brand-dark)';
	const colorIconActive = 'var(--epods--color-bluegrey-700)';
	const [activeKey, setActiveKey] = React.useState<React.Key>('2');
	const [colorIconLeft, setColorIconLeft] = React.useState<string>(colorIconDefault);
	const [colorIconRight, setColorIconRight] = React.useState<string>(colorIconDefault);
	const {
		orientation = 'horizontal',
		fill = 'default',
		initTab = 0,
		reverse,
		activateOnFocus = false,
		overrides,
		size = 'default',
		children,
		...rest
	} = props;
	const IconRight = IconContainerF(props, 'right');
	const IconLeft = IconContainerF(props, 'left');
	const [css] = useStyletron();

	// TODO: move to index.tsx, and review the types if they are in the correct interface
	// useEffect(() => {
	// 	const defaultInitTab = props.items ? 0 : 1;

	// 	setActiveKey(initTab || defaultInitTab);

	// 	console.log('initTab 1');
	// }, [initTab, props.items]);

	// useEffect(() => {
	// 	props.initTab && setActiveKey(initTab);

	// 	console.log('initTab 2');
	// }, [initTab, props.initTab]);

	const onChange = ({ activeKey }: { activeKey: string }) => {
		const { onChange } = props;
		typeof onChange === 'function' && onChange({ activeKey });
	};

	const overridesTabsSizesStyle = {
		Tab: {
			style: {
				color: 'red',
				fontSize: '20px',
			},
		},
	};

	const getTabs = () => {
		const { activeKey = 1, disabled, orientation, children, overrides = {} } = props;

		const tabs = React.Children.map(children, (child: any, index) => {
			if (!child) return;

			const key = child.key || String(index);

			console.log('key', key, activeKey);

			return React.cloneElement(child, {
				key,
				id: key, // for aria-labelledby
				active: true, // key === activeKey,
				disabled: disabled || child.props.disabled,
				$orientation: orientation,
				// onSelect: () => onChange({ activeKey: key }),
				children: child.props.title,
				overrides: mergeOverrides(overridesTabsSizesStyle, child.props.overrides || {}),
			});
		});

		return tabs;
	};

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
		<div className={`${css(tabWrapperStyles(props))} ${props.className}`} ref={ref}>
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
								{/* Icon doesn't have the same sizing type as tab */}
								<MIcon size="var(--epods--icon-medium)" color={colorIconLeft} icon="navigate_before" />
							</button>
						</IconLeft>
				  )}
			<Tabs
				activeKey={activeKey}
				onChange={({ activeKey }: { activeKey: React.Key }) => setActiveKey(activeKey)}
				orientation={orientation}
				fill={fill}
				activateOnFocus={activateOnFocus}
				{...rest}
				overrides={
					overrides
						? mergeOverrides(customOverrides(props, orientation), overrides as any)
						: customOverrides(props, orientation)
				}
			>
				{props.items &&
					props.items.map((item: any, index: number) => {
						const TabPanelComponentOverride = item.content ? {} : <></>;
						return (
							<Tab
								key={index}
								title={item.title}
								overrides={{
									TabPanel: {
										...TabPanelComponentOverride,
									},
									...overridesTabsSizesStyle,
								}}
							/>
						);
					})}
				{/* {!props	.items && props.children} */}
				{!props.items && getTabs()}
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
								{/* Icon doesn't have the same sizing type as tab */}
								<MIcon size={'var(--epods--icon-medium)'} color={colorIconRight} icon="navigate_next" />
							</button>
						</IconRight>
				  )}
		</div>
	);
});
