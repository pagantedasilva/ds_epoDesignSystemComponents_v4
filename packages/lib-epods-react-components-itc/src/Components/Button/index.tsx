import React from 'react';
import { ButtonPropsBase } from './types';
//*/ Develop
import { Button as BaseButton } from '../../../../lib-epods-react-components/src/Components/Button';
/*/
//Build
import { Button as BaseButton } from '@epo/ epods-react-components/lib/Components/Button';
//*/

export type ButtonProps = ButtonPropsBase & React.ComponentPropsWithRef<'button'> 

export const Button = React.forwardRef((props: ButtonProps , ref) => {
    const { children, size = 'default', ...rest } = props
    const onlyIconsWith = props.onlyIcon ? {width: 'var(--epods--button-onlyicon-'+size+'-width)'} : {}
    return (<BaseButton {...rest} ref={ref} size={size} overrides={{
        BaseButton: {
            style: {
                borderRadius: props.onlyIcon ? '50%' : '4px',
                ...onlyIconsWith
            }
        }
    }}>
        {!props.onlyIcon && children}
    </BaseButton>)
})