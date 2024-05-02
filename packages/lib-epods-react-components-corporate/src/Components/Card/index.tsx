import React from 'react';

export const Card = React.forwardRef((props: any, ref) => {
    const { children, className, ...rest } = props

    return (<div {...rest} ref={ref} className={`rounded pt-s2 px-m1 pb-m shadow-sm1 ${className || ''}`} >
        {children}
    </div>)
})

