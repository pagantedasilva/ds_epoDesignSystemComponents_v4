import React from 'react';
import { CheckboxPropsBase } from './types';
import { CheckboxProps as BaseUICheckboxProps } from 'baseui/checkbox';
//*/ Develop
import { Checkbox as BaseCheckbox } from '../../../../lib-epods-react-components/src/Components/Checkbox';
/*/
//Build
import { Checkbox as BaseCheckbox } from '@epo/ epods-react-components/lib/Components/Checkbox';
//*/

export type CheckboxProps = BaseUICheckboxProps & CheckboxPropsBase & React.ComponentPropsWithRef<'input'> 

export const Checkbox = React.forwardRef((props: CheckboxProps , ref) => {
    const { children, ...rest } = props
    return (<BaseCheckbox {...rest} ref={ref}>
        {children}
    </BaseCheckbox>)
})