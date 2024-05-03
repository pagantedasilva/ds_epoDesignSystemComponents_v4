import React from 'react';
import { Card } from '../Card';


export type FormCardProps = {
    children?: React.ReactNode;
    theme?: 'default' | 'info'
} & React.ComponentPropsWithRef<'div'>

export const PanelCard = React.forwardRef((props: FormCardProps, ref) => {
    const { children, className, theme = 'default', ...rest } = props

    return (<Card {...rest} ref={ref} className={`${theme == 'default' ? 'bg-light' : 'bg-info'} ${className || ''}`} >
        {children}
    </Card>)
})

