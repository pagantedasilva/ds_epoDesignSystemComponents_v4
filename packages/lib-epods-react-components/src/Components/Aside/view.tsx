import React, { useEffect } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { SplitButton } from '../Split-button';
import { STYLES } from './styles';
import { Container } from '../../Lib/Container';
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
	const [isContainerWidth, setIsContainerWidth] = React.useState(0);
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
		if (!defaultIsCollapsed && (isContainerWidth < 200)) {
			wrapperRef?.current?.style?.setProperty('width', '350px')
		}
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


	const _items = [
		{
			id: "0", label: 'Small', icon: <div className={css({
				display: 'inline-block',
				width: '18px',
				height: '16px',
				border: '1px solid var(--epods--color-text-primary)',
				borderLeftWidth: '5px !important',
				marginRight: 'var(--epods--space-inset-s)',
				borderRadius: '2px'
			})}></div>
		},
		{
			id: "1", label: 'Medium', icon: <div className={css({
				display: 'inline-block',
				width: '18px',
				height: '16px',
				border: '1px solid var(--epods--color-text-primary)',
				borderLeftWidth: '9px !important',
				marginRight: 'var(--epods--space-inset-s)',
				borderRadius: '2px'
			})}></div>
		},
		{
			id: "2", label: 'Large', icon: <div className={css({
				display: 'inline-block',
				width: '18px',
				height: '16px',
				border: '1px solid var(--epods--color-text-primary)',
				borderLeftWidth: '12px !important',
				marginRight: 'var(--epods--space-inset-s)',
				borderRadius: '2px'
			})}></div>
		},
		{ id: "3", label: 'Custom', icon: false },
	]

	const wrapperRef = React.useRef<HTMLDivElement>(null);

	return (
		<SidebarContext.Provider
			value={{
				isCollapsed,
			}}
		>
			<div data-epo={cssVersion} className={parentClassName}>
				<div
					ref={wrapperRef}
					className={`${isWidth == 3 ? " resizable-x " : ""}` +
						css({
							...STYLES.CONTAINER,
							width: isCollapsed ? 'auto !important' : isWidth < 3 ? _widths[isWidth] + " !important" : _widths[1],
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

					<Container definition={[]}
						onChange={(_vars: any, _size: number) => {
							setIsContainerWidth(_size)
							if (_size < 150) {
								setIsCollapsed(true);
								wrapperRef?.current?.style?.setProperty('width', '350px') //     .width = '350px';
								onChange && onChange({ isCollapsed: true } as any)
							}
						}}>
						{!isCollapsed && (
							<>
								<div className={css({
									position: 'relative',
									zIndex: "2",
									opacity: `${isContainerWidth < 170 ? "0.8" : "1"}`,
									display: 'flex',
									padding: 'var(--epods--space-inset-s)',
									justifyContent: 'space-between',
									alignItems: 'center',
								})}>
									<div className={css({ display: 'flex' })}>
										<Button
											theme="toggle"
											size={isContainerWidth < 230 ? "compact" : "default"}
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
										{isContainerWidth < 320 ?
											<span>
												<SplitButton
													onItemSelect={(item: any) => {
														const _id: number = parseInt(item.id)
														setIsWidth(_id)
													}}
													size={isContainerWidth < 230 ? "compact" : "default"}
													theme='toggle' labelFromOptions items={_items} />
											</span> :
											<span>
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
													shape="square"
													isSelected={isWidth == 2}
													onClick={(e: any) => setIsWidth(2)}>
													LG
												</Button>
												<Button
													theme="toggle"
													className={css({ marginLeft: '-1px' })}
													shape="last"
													isSelected={isWidth == 3}
													onClick={(e: any) => setIsWidth(3)}>
													Custom
												</Button>
											</span>

										}
									</div>
									<div className={css({
										display: 'flex',
									})}>
										<CloseIconComponent
											style={{ marginTop: '4px', marginBottom: '4px', marginRight: '4px', marginLeft: 'auto' }}
											onClick={(event: any) => {
												setIsCollapsed(true);
												onChange && onChange({ isCollapsed: true, ...event })
											}}></CloseIconComponent>
									</div>
								</div>
								<div className={css({
									...STYLES.SCROLLABLE_CONTAINER,
									opacity: `${isContainerWidth < 170 ? "0.6" : "1"}`,
								})}>{renderChildrenWithProps(children, {})}
								</div>
							</>
						)}
					</Container>
				</div>
			</div>
		</SidebarContext.Provider >
	);
};
