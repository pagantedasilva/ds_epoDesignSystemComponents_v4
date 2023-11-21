import React, { useEffect, useRef, useState } from 'react';
import { borderRadius, marginSize } from '../../Utilities/utils/Theming';
import { StyleObject, Theme, useStyletron } from '../../Themes';
import { TItem } from '../List/types';
import * as meta from '../../meta-data.json';
import { MIcon, NoIcon } from '../Icon';
import { Button } from '../Button';
import { Popover, StatefulPopover } from '../Popover';
import { ButtonLists } from '.';
import { containerStyle, utilEnhancerStyle, customLayoutStyle, mainButtonStyle, splitButtonStyle, utilClassName, basicItemOptionStyle } from './styles';


const utilEnhancer = (item: any, css: any) => {
	if (typeof item.icon == 'string') {
		return (
			<MIcon
				icon={item.icon}
				size="var(--epods--icon-size-small)"
				color="var(--epods--color-text-primary)"
				title={item.icon}
				className={css(utilEnhancerStyle)}
			/>
		);
	} else if (typeof item.icon == 'boolean' && item.icon === false) {
		return (
			<NoIcon className={css(utilEnhancerStyle)} />
		);
	} else {
		return item.icon
	}
}

export const MainButtonOption = React.forwardRef(({ item, isSelected, ...rest }: any, ref: any) => {
	const [css] = useStyletron();
	const enhancer = utilEnhancer(item, css);

	const buttonRef = useRef<HTMLButtonElement>(null);

	return (
		<button data-epo="list-option-button" disabled={item.disabled} ref={ref}
			/* onClick={() => { item.onClick && item.onClick(); }} */
			className={css(mainButtonStyle(item))}
			{...rest}>

			{enhancer && <div className={css({ flexShrink: 0, display: 'flex' })}>
				{enhancer}
			</div>}
			{!item.customLayout && <div className={css(customLayoutStyle(item))}>
				<div className={css({ flexGrow: '1' })}>
					{item.label}
				</div>
				{item.items && !item.split && <MIcon icon="navigate_next" color="var(--epods--color-text-button-tertiary)" />}
			</div>}
			{item.customLayout &&
				<div className={css({ flexGrow: 1, textAlign: 'left' })}>
					{item.customLayout}
				</div>
			}

		</button>)
})

export const BasicItem = React.memo((props: any) => {
	const {
		selected,
		isHighlighted,
		disabled,
		theme,
		size,
		className,
		label,
		icon,
		id,
		checked,
		custom,
		subItemContent,
		subItemPosition,
		subListItemContent,
		subListItemPosition,
		onFocus,
		onBlur,
		actions,
		items,
		split,
		splitContent,
		customLayout,
		onSelect,
		...rest } = props;

	const [css] = useStyletron();
	const splitSubitemsRef = React.useRef(null);
	const subitemsRef = React.useRef(null);
	const [ariaSelected, setAriaSelected] = useState<any>("false");
	const [isSplitSubitemsOpen, setSplitSubitemsOpen] = useState<boolean>(false);
	const [isSubitemsOpen, setSubitemsOpen] = useState<boolean>(false);
	const _role = disabled ? {} : { role: "button", tabIndex: 0 }
	const { onClick, ...basicProps } = props


	return (
		<div className={css(containerStyle)}>
			<div /* {..._role} */
				className={`${className} ${css(utilClassName({ className, props, disabled, isHighlighted, subItemContent, selected, theme, size }))}`}
				/* onFocus={(e) => { setAriaSelected(true); onFocus && onFocus(e) }}
				onBlur={(e) => { setAriaSelected(false); onBlur && onBlur(e) }} */
				aria-disabled={disabled ? "true" : "false"}
				data-epo={`epo-item-${meta.version}`}
				part={`epo-item-${meta.version}`}
				{...rest}
			>
				<div id={String(id)} className={css(basicItemOptionStyle(selected, isSubitemsOpen))} >
					{(!split && items)
						? <>
							<StatefulPopover focusLock renderAll autoFocus inverted placement="right"
								mountNode={subitemsRef.current}
								content={<div className="w-100" onClick={(e) => { e.stopPropagation() }}>
									<ButtonLists items={items || []}  />
								</div>}
								onOpen={() => setSubitemsOpen(true)}
								onClose={() => setSubitemsOpen(false)}
							>
								<MainButtonOption item={basicProps} isSelected={isSubitemsOpen} />
							</StatefulPopover>
							<span ref={subitemsRef}></span>
						</>
						: <MainButtonOption item={basicProps} />
					}
					{actions && <div className={css({ flexShrink: 0 })} onClick={(e) => { e.stopPropagation() }}>
						{actions}
					</div>}
				</div>
			</div>
			{split &&
				<div className={"mr-xs pl-s border-left border-light"}>
					<StatefulPopover focusLock renderAll autoFocus inverted placement="right"
						mountNode={splitSubitemsRef.current}
						content={<>
							{splitContent}
							<ButtonLists items={items || []} />
						</>}
						onOpen={() => setSplitSubitemsOpen(true)}
						onClose={() => setSplitSubitemsOpen(false)}
					>
						<Button aria-label="submenu" size="mini" theme="tertiary-phantom" iconBefore='navigate_next'
							isSelected={isSplitSubitemsOpen}
							overrides={{
								BaseButton: {
									style: splitButtonStyle
								}
							}} />
					</StatefulPopover>
					<span ref={splitSubitemsRef}></span>
				</div>
			}
		</div>
	)
})