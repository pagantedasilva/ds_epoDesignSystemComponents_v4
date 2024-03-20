import React, { useCallback, useState } from 'react';
import { StyleObject, useStyletron } from '../../Themes';
import * as meta from '../../meta-data.json';
import { containerStyle, utilEnhancerStyle, customLayoutStyle, splitButtonStyle, ListItemStyle, basicItemOptionStyle } from './styles';
import { MIcon, NoIcon } from '../Icon';


/* const ItemWrapper = React.forwardRef(({...rest}: any, ref) => {
	const [css] = useStyletron();
    return (<div {...rest} ref={ref} className={css(containerStyle)}>

    </div>)
})
 */



export const utilClassName = ({ className, props, disabled, selected, size }: any) => {
	const _hoverDisabled = disabled ? { borderColor: "transparent" } : {}

	return {
		...ListItemStyle({
			...props
		}),
		cursor: disabled ? 'default' : 'pointer',
		flexGrow: '1',
		':focus-within': {
			borderWidth: '1px',
			borderStyle: 'solid',
			borderColor: 'var(--epods--color-border-active)',
			..._hoverDisabled,
			backgroundColor: 'transparent',
			outline: 'none',
		}
	}
}

export const ItemWrapper = React.forwardRef((props: any, ref: any) => {
	const {
		selected,
		isHighlighted,
		disabled,
		size,
		className,
		id,
		actions,
		actionsOnSelected,
        children,
		...rest } = props;

	const [css] = useStyletron();
	const [isSubitemsOpen, setSubitemsOpen] = useState<boolean>(false);
	const { onClick, ...basicProps } = props

	return (
		<div className={css(containerStyle)} ref={ref}>
			<div
				className={`${className} ${css({
					...utilClassName({ className, props, disabled, selected, size }),
					width: '100%',
					overflow: 'hidden',
					borderRadius: '4px'
				})}`}
				aria-disabled={disabled ? "true" : "false"}
				data-epo={`epo-item-${meta.version}`}
				part={`epo-item-${meta.version}`}
				{...rest}
			>
				<div id={String(id)} className={css(basicItemOptionStyle(selected, isSubitemsOpen))} >
					{children}
				</div>
			</div>
		</div>
	)
})


const utilEnhancer = (icon: any, css: any) => {
	if (typeof icon == 'string') {
		return (
			<MIcon
				icon={icon}
				size="var(--epods--icon-size-small)"
				color="var(--epods--color-text-primary)"
				title={icon}
				className={css(utilEnhancerStyle)}
			/>
		);
	} else if (typeof icon == 'boolean' && icon === false) {
		return (
			<NoIcon className={css(utilEnhancerStyle)} />
		);
	} else {
		return icon
	}
}



export const mainButtonStyle = (disabled) => ({
	display: 'flex',
	flexGrow: 1,
	alignItems: 'center',
	borderWidth: 0,
	backgroundColor: 'transparent',
	':focus': {
		outlineWidth: 0
	},
	width: '100%',
	paddingTop: 'var(--epods--space-inset-xs)',
	paddingBottom: 'var(--epods--space-inset-xs)',
	paddingLeft: 'var(--epods--space-inset-s)',
	cursor: disabled ? 'unset' : 'pointer',
	color: disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
	overflow: 'hidden',
	fontFamily: 'var(--epods--font-secondary)',
	fontWeight: '100',
	fontSize:'var(--epods--dropdown-default-font-size)',
} as StyleObject)

export const MainButtonOption = React.forwardRef(({ id, children, icon, disabled, isSelected, onToggle, onClick, actionsOnSelected, ...rest }: any, ref: any) => {
	const [css] = useStyletron();
	const enhancer = utilEnhancer(icon, css);

	return (
		<button data-epo="list-option-button" disabled={disabled} ref={ref}
			onClick={(e) => {
				onToggle && onToggle(id)
				onClick && onClick(e)
			}}
			className={css(mainButtonStyle(disabled))}
			{...rest}
			/* onKeyDown={(e: any) => { focusNextElement(e, item['data-key'], item['data-disabledcount']); return true }} */
			/* data-keybutton={item['data-key']} */
		>

			{enhancer && <div className={css({ flexShrink: 0, display: 'flex' })}>
				{enhancer}
			</div>}
			<div /* className={css(customLayoutStyle(item))} */>
				<div className={css({
					flexGrow: '1',
					textOverflow: 'ellipsis',
					overflow: 'hidden',
					whiteSpace: 'nowrap',
				})}>
					{children}
				</div>
			</div>

		</button>)
})