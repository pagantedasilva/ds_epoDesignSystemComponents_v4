import React from "react"
import { Badge as BaseBadge, BadgeProps as BaseBadgeProps } from "@epo/epods-react-components-neutral/src/Components/Badge"
import { useStyletron } from "@epo/epods-react-components-neutral/src/Themes";


export type BadgeProps = {
    children?: React.ReactNode; 
    theme?: 'light' | 'dark';
    outline?: boolean
}  
& React.ComponentPropsWithRef<'span'>

const BadgeStyles = (props) => ({
    light: {
        borderStyle: 'solid',
        borderColor: 'var(--epods--color-corporate-cool-grey-15)',
        borderWidth: props.outline ? '1px' : '0px',
		borderRadius: 'pill',
        backgroundColor:'var(--epods--color-corporate-cool-grey-87)',
        textColor: 'var(--epods--color-corporate-cool-grey-15)',
        fontSize: 'regular',
        fontWeight: 'regular',
    } as any,
    dark: {        
        borderStyle: 'solid',
        borderColor: 'var(--epods--color-corporate-neutral-white)',
        borderWidth: props.outline ? '1px' : '0px',
		borderRadius: 'pill',
        backgroundColor:'var(--epods--color-corporate-cool-grey-29)',
        textColor: 'var(--epods--color-corporate-neutral-white)',
        fontSize: 'regular',
        fontWeight: 'regular',
    } as any
})

export const Badge = React.forwardRef((props: BadgeProps, ref) => {
    const { children, theme= "light", className, ...rest } = props
    const _badgeStyles = BadgeStyles(props)

    return (<BaseBadge {...rest} {..._badgeStyles[theme]} ref={ref} className={`${className || ''}`} >
        {children}
    </BaseBadge>)
})




