import React, { useEffect } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { STYLES } from './styles';
import { IDummyProps } from './types';
import { borderColor, borderWidth, CloseIconComponent } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

const cloneWithProp = (child: React.ReactElement<any, string | React.JSXElementConstructor<any>>, prop: any) => React.cloneElement(child, { ...prop })

const SidebarContext = React.createContext({
	isCollapsed: false,
});

function useDidUpdateEffect(fn: Function, inputs: Array<any>) {
	const didMountRef = React.useRef(false);

	React.useEffect(() => {
		if (didMountRef.current) fn();
		else didMountRef.current = true;
	}, [fn]);
}

export const CustomSidebar: React.FC<IDummyProps> = ({
	defaultIsCollapsed = true,
	children,
	onIsCollapsedChange,
	onChange,
	...rest
}) => {
	const [css] = useStyletron();
	const { className, ...restWithoutClassName } = rest;
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
	const [isOverlay, setIsOverlay] = React.useState(true); // isOverlay
	const [isContentPushed, setIsContentPushed] = React.useState(false);// !isOverlay
	const [isWidth, setIsWidth] = React.useState(0);
	const collapseButton = React.useRef<any>();

	const _widths = ['350px', '500px', '800px']

	if (!children) {
		throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	}

	useDidUpdateEffect(() => {
		if (collapseButton.current) {
			// @ts-ignore
			Array.from(collapseButton.current.childNodes)[0]?.focus();
		}
		onIsCollapsedChange && onIsCollapsedChange(isCollapsed);
	}, [isCollapsed]);

	useEffect(() => {
		defaultIsCollapsed != isCollapsed && setIsCollapsed(defaultIsCollapsed)
	}, [defaultIsCollapsed]);

	/**
	 * To create space for Pin button
	 */
	const sidebarContainerHeight = {
		height: '100%'
	};
	const parentClassName = isContentPushed
		? css(sidebarContainerHeight)
		: css({ position: 'relative', width: '0', ...sidebarContainerHeight });

	const contentShadow = isOverlay && !isCollapsed
		? 'var(--epods--box-shadow-fifth-right)'
		: 'none'

	const overShadow = () => {
		return isContentPushed
			? 'none'
			: contentShadow;
	}

	const cssVersion = `epo-aside-${meta.version}`;

	const renderChildrenWithProps = (children: any, props: any) => React.Children.map(children, child => {
		if (React.isValidElement(child)) {
			return cloneWithProp(child, { ...props });
		}
		return child;
	});

	return (
		<SidebarContext.Provider
			value={{
				isCollapsed,
			}}
		>
			<div data-epo={cssVersion} className={parentClassName}>
				<div
					className={css({
						...STYLES.CONTAINER,
						width: isCollapsed ? 'auto' : _widths[isWidth],
						position: 'relative',
						overflow: 'visible',
						...borderColor('var(--epods--color-border-light)'),
						borderStyle: 'solid',
						...borderWidth('var(--epods--border-width)'),
						boxShadow: overShadow()
					}) + ` ${className || ''}	`
					}
					{...restWithoutClassName}
				>
					{!isCollapsed && (
						<>
							<div className={css({
								display: 'flex',
								padding: 'var(--epods--space-inset-s)',
								justifyContent: 'space-between',
								alignItems: 'center',
							})}>
								<div>
									<Button
										theme="toggle"
										className={css({ marginRight: 'var(--epods--space-inset-s)' })}
										isSelected={!isOverlay}
										onClick={(e: any) => {
											const _isOverlay = !isOverlay
											setIsOverlay(_isOverlay)
											//setIsHoverActive(_isOverlay)
											setIsContentPushed(!_isOverlay)
										}}>
										Pin
									</Button>
									<Button
										theme="toggle"
										shape="first"
										isSelected={isWidth == 0}
										onClick={(e: any) => setIsWidth(0)}>
										SM
									</Button>
									<Button
										theme="toggle"
										className={css({ marginLeft: '-1px' })}
										shape="square"
										isSelected={isWidth == 1}
										onClick={(e: any) => setIsWidth(1)}>
										MD
									</Button>
									<Button
										theme="toggle"
										className={css({ marginLeft: '-1px' })}
										shape="last"
										isSelected={isWidth == 2}
										onClick={(e: any) => setIsWidth(2)}>
										LG
									</Button>
								</div>
								<div className={css({ display: 'flex' })}>
									<CloseIconComponent style={{ marginTop: '4px', marginBottom: '4px', marginRight: '4px', marginLeft: 'auto' }} onClick={(event: any) => {
										setIsCollapsed(true);
										//setIsHoverActive(false);
										onChange && onChange({ isCollapsed: true, ...event })
									}}></CloseIconComponent>
								</div>
							</div>
							<div className={css(STYLES.SCROLLABLE_CONTAINER)}>{renderChildrenWithProps(children, {})}
							</div>
						</>
					)}
				</div>
			</div>
		</SidebarContext.Provider >
	);
};
