import React, { useEffect } from 'react';
import { Tabs } from 'baseui/tabs-motion';
import { mergeOverrides, useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Tab } from '../Tab-motion';
import { iconContainerButton, IconContainerF, tabWrapperStyles } from './styles';
import { MIcon } from '../Icon';
import { overrides as customOverrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View = React.forwardRef((props: EpoType, ref: any) => {
	const colorIconDefault = 'var(--epods--color-text-button-tertiary)';
	const colorIconActive = 'var(--epods--color-text-button-tertiary-active)';
	const [activeKey, setActiveKey] = React.useState<React.Key>(0);
	const [colorIconLeft, setColorIconLeft] = React.useState<string>(colorIconDefault);
	const [colorIconRight, setColorIconRight] = React.useState<string>(colorIconDefault);
	const {
		orientation = 'horizontal',
		fill = 'default',
		initTab,
		reverse,
		activateOnFocus = false,
		overrides,
		...rest
	} = props;
	const IconRight = IconContainerF(props, 'right');
	const IconLeft = IconContainerF(props, 'left');
	const [css] = useStyletron();

	// TODO: move to index.tsx, and review the types if they are in the correct interface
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
							<MIcon size="var(--epods--icon-medium)" color={colorIconLeft} icon="navigate_before" />
						</button>
					</IconLeft>
				)}
			<Tabs
				// ref={ref}  // TODO : not accepted review on the next version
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
						const TabPanelComponentOverride = item.content ? {} : { component: () => <></> }
						return (
							<Tab key={index} title={item.title} overrides={{
								TabPanel: {
									...TabPanelComponentOverride
								},
								ArtworkContainer: {
									style: {
										marginRight: 'var(--epods--space-inset-xs)'
									}
								}
							}} >{item.content}</Tab>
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
							<MIcon size={'var(--epods--icon-medium)'} color={colorIconRight} icon="navigate_next" />
						</button>
					</IconRight>
				)}
		</div>
	);
});
