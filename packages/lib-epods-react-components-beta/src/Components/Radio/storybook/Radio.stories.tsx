import React, { useState } from 'react'
import { useStyletron } from '../../../Themes'
import { Button } from '../../Button'
import { MIcon } from '../../Icon'
import { RadioGroup } from '../../Radio-group'
import MemoRadio, { DocRadio as Radio, IPropTypes } from './RadioDoc'

export default {
    title: 'Form/Radio',
    component: Radio,
    argTypes: {
        children: { table: { category: 'Content' } },
        description: { table: { category: 'Content' } },
        disabled: { table: { category: 'Content' } },
        value: { table: { category: 'HTML attributes' } },
        onMouseDown: { table: { category: 'Events' }, action: 'onMouseDown' },
        onMouseUp: { table: { category: 'Events' }, action: 'onMouseUp' },
        'aria-attrs': { table: { category: 'Element attributes' } },
        'data-attrs': { table: { category: 'Element attributes' } },
        id: { table: { category: 'Element attributes' } },
        className: { table: { category: 'Element attributes' } },
        HtmlKey: { table: { category: 'Element attributes' } },
        HtmlRef: { table: { category: 'Element attributes' } },
        HtmlTitle: { table: { category: 'Element attributes' } },
        name: { table: { category: 'Element attributes' } },
        tabIndex: { table: { category: 'Element attributes' } },
    },
    parameters: {
        docs: {
            source: {
                type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: ''
            }
        }
    }
}

export const Info = ({children="Medium label. Medium label.", description="Medium description. Medium description.", ...args}: IPropTypes) => {
    const [value, setValue] = useState('1');
    const [css, theme] = useStyletron();
    const radioHandler = (e: any) => {
        setValue(e.target.value);
    };
    return (    
        <RadioGroup name="radio-g" value={value} onChange={radioHandler}>
            <Radio value="1" description={description} {...args} data-manu="manu-test" aria-manu="manu-test">
                {children} 
                <MIcon icon="info" color="lightblue" size="16px" className={css({verticalAlign: 'text-top'})}></MIcon>
            </Radio>
            <Radio value="2" description={description} {...args}>
                {"Medium label"} 
                <MIcon icon="info" color="lightblue" size="16px" className={css({verticalAlign: 'text-top'})}></MIcon>
            </Radio>
        </RadioGroup>
    )
}



