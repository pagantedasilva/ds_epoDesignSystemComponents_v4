import React from "react"
import { Badge as BaseBadge, BadgeProps as BaseBadgeProps } from "@epo/epods-react-components/src/Components/Badge"
import { useStyletron } from "@epo/epods-react-components/src/Themes";


export type BadgeProps = {
    children?: React.ReactNode; 
    theme?: 'light' | 'dark';
    outline?: boolean
}  
& React.ComponentPropsWithRef<'span'>

const BadgeStyles = (props) => ({
    light: {
        borderStyle: 'solid',
        borderColor: '#333',
        borderWidth: props.outline ? '1px' : '0px',
        backgroundColor:'#DFE5E9',
        textColor: '#333',
        fontSize: 'default',
        fontWeight: 'regular',
    },
    dark: {        
        borderStyle: 'solid',
        borderColor: '#FFF',
        borderWidth: props.outline ? '1px' : '0px',
        backgroundColor:'#738296',
        textColor: '#FFF',
        fontSize: 'default',
        fontWeight: 'regular',
    }
})

export const Badge = React.forwardRef((props: BadgeProps, ref) => {
    const { children, theme= "light", className, ...rest } = props
	const [css] = useStyletron();

    const _badgeStyles = BadgeStyles(props)

    return (<BaseBadge {...rest} {..._badgeStyles[theme]} ref={ref} className={`${css({borderRadius: '20px'})} ${className || ''}`} >
        {children}
    </BaseBadge>)
})




