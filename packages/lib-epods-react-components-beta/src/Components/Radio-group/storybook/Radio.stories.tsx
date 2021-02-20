import React, { useState } from 'react'

import { DocRadioGroup as RadioGroup, IPropTypes } from './RadioDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { FormControl } from '../../Form-control'
import { Radio } from '../../Radio'
import { useStyletron } from '../../../Themes'
import { ProgressSteps } from '../../../Themes/themeProvider/components'


export default {
    title: 'Form/RadioGroup',
    component: RadioGroup,
    argTypes: {
        align:  { table: { category: 'Theming and layout' } },
        autoFocus:  { table: { category: 'Theming and layout' } },
        disabled:  { table: { category: 'Theming and layout' } },
        error:  { table: { category: 'Theming and layout' } },
        children:  { table: { category: 'Content' } },
        items:  { table: { category: 'Content' } },
        value:  { table: { category: 'Content' } },
        required:       { table: { category: 'Element attributes' } },
        key:       { table: { category: 'Element attributes' } },
        ref:       { table: { category: 'Element attributes' } },
        onBlur:  { table: { category: 'Events' }, action: 'onBlur' },
        onChange:  { table: { category: 'Events' }, action: 'onChange' },
        onFocus:  { table: { category: 'Events' }, action: 'onFocus' },
        onMouseEnter:  { table: { category: 'Events' }, action: 'onMouseEnter' },
        onMouseLeave:  { table: { category: 'Events' }, action: 'onMouseLeave' },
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
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
        docs: {
            source: {
              // type: 'code' // It shows all code of story not only the button definition
            },
            description: { 
                component: '' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => {
    const [value, setValue] = useState('');
    const radioHandler = (e: any) => {
        setValue(e.target.value);
        args.onChange && args.onChange(e)
    };
    return (    
        <RadioGroup
            name="option"
            {...args}
            items={[
                { label: 'label 001', value: '1' },
                { label: 'label 002', value: '2', disabled: true },
                { label: 'label 003', value: '3', description: 'Description' },
            ]}
            value={args.value || value}
            onChange={radioHandler}
        ></RadioGroup>
    )
}

export const Vertical = (args: IPropTypes) => {
    const [value, setValue] = useState('');
    const radioHandler = (e: any) => {
        setValue(e.target.value);
    };
    return (
        <div className="d-flex flex-wrap">
            <div className="w-8-24 pr-m">
                <FormControl label="Default:" caption="Radio group caption.">
                    <RadioGroup name="option" value={value} onChange={radioHandler}>
                        <Radio value="1" description="Medium description. Medium description. ">
                            Medium label. Medium label.
                        </Radio>
                        <Radio value="2" description="Short Description">
                            Long label. Very long label. Very very long label.
                        </Radio>
                        <Radio value="3"
                            description="Large description. Large description. Large description" >
                            Radio label
                        </Radio>
                        <Radio value="4">Medium label. Medium label.</Radio>
                        <Radio value="5">Long label. Very long label. Very very long label.</Radio>
                        <Radio value="6">Radio label</Radio>
                    </RadioGroup>
                </FormControl>
            </div>
            <div className="w-8-24 pr-m">
                <FormControl label="Error:" error caption="Radio group caption.">
                    <RadioGroup name="option2" value={value} onChange={radioHandler}>
                        <Radio value="1" description="Medium description. Medium description. ">
                            Medium label. Medium label.
                        </Radio>
                        <Radio value="2" description="Short Description">
                            Long label. Very long label. Very very long label.
                        </Radio>
                        <Radio value="3"
                            description="Large description. Large description. Large description" >
                            Radio label
                        </Radio>
                        <Radio value="4">Medium label. Medium label.</Radio>
                        <Radio value="5">Long label. Very long label. Very very long label.</Radio>
                        <Radio value="6">Radio label</Radio>
                    </RadioGroup>
                </FormControl>
            </div>
            <div className="w-8-24 pr-m">
                <FormControl disabled label="Disabled:" caption="Radio group caption.">
                    <RadioGroup name="option3" value={value} onChange={radioHandler}>
                        <Radio value="1" description="Medium description. Medium description. ">
                            Medium label. Medium label.
                        </Radio>
                        <Radio value="2" description="Short Description">
                            Long label. Very long label. Very very long label.
                        </Radio>
                        <Radio value="3"
                            description="Large description. Large description. Large description" >
                            Radio label
                        </Radio>
                        <Radio value="4">Medium label. Medium label.</Radio>
                        <Radio value="5">Long label. Very long label. Very very long label.</Radio>
                        <Radio value="6">Radio label</Radio>
                    </RadioGroup>
                </FormControl>
            </div>
        </div>
    );
}

export const Horizontal = (args: IPropTypes) => {
    const [css, theme] = useStyletron();
    const [value, setValue] = useState('');
    const radioHandler = (e: any) => {
        setValue(e.target.value);
    };
    return (    
        <div className="d-flex flex-wrap">
            <div className="w-24-24 pr-m">
                <FormControl label="Default:" caption="Radio group caption.">
                    <RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
                        <Radio value="1" description="Medium description. Medium description. " className={"w-6-24 " + css({minWidth: "250px"})}>
                            Medium label. Medium label.
                        </Radio>
                        <Radio value="2" description="Short Description" className={"w-6-24 " + css({minWidth: "250px"})}>
                            Long label. Very long label. Very very long label.
                        </Radio>
                        <Radio value="3" className={"w-6-24 " + css({minWidth: "250px"})}
                            description="Large description. Large description. Large description" >
                            Radio label
                        </Radio>
                        <Radio value="4" className={"w-6-24 " + css({minWidth: "250px"})}>Medium label. Medium label.</Radio>
                        <Radio value="5" className={"w-6-24 " + css({minWidth: "250px"})}>Long label. Very long label. Very very long label.</Radio>
                        <Radio value="6" className={"w-6-24 " + css({minWidth: "250px"})}>Radio label</Radio>
                    </RadioGroup>
                </FormControl>
            </div>
            <div className="w-24-24 pr-m">
                <FormControl label="Error:" error caption="Radio group caption.">
                    <RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
                        <Radio value="1" description="Medium description. Medium description. " className={"w-6-24 " + css({minWidth: "250px"})}>
                            Medium label. Medium label.
                        </Radio>
                        <Radio value="2" description="Short Description" className={"w-6-24 " + css({minWidth: "250px"})}>
                            Long label. Very long label. Very very long label.
                        </Radio>
                        <Radio value="3" className={"w-6-24 " + css({minWidth: "250px"})}
                            description="Large description. Large description. Large description" >
                            Radio label
                        </Radio>
                        <Radio value="4" className={"w-6-24 " + css({minWidth: "250px"})}>Medium label. Medium label.</Radio>
                        <Radio value="5" className={"w-6-24 " + css({minWidth: "250px"})}>Long label. Very long label. Very very long label.</Radio>
                        <Radio value="6" className={"w-6-24 " + css({minWidth: "250px"})}>Radio label</Radio>
                    </RadioGroup>
                </FormControl>
            </div>
            <div className="w-24-24 pr-m">
                <FormControl disabled label="Disabled:" caption="Radio group caption.">
                    <RadioGroup name="option2" value={value} onChange={radioHandler} align={'horizontal'}>
                        <Radio value="1" description="Medium description. Medium description. " className={"w-6-24 " + css({minWidth: "250px"})}>
                            Medium label. Medium label.
                        </Radio>
                        <Radio value="2" description="Short Description" className={"w-6-24 " + css({minWidth: "250px"})}>
                            Long label. Very long label. Very very long label.
                        </Radio>
                        <Radio value="3" className={"w-6-24 " + css({minWidth: "250px"})}
                            description="Large description. Large description. Large description" >
                            Radio label
                        </Radio>
                        <Radio value="4" className={"w-6-24 " + css({minWidth: "250px"})}>Medium label. Medium label.</Radio>
                        <Radio value="5" className={"w-6-24 " + css({minWidth: "250px"})}>Long label. Very long label. Very very long label.</Radio>
                        <Radio value="6" className={"w-6-24 " + css({minWidth: "250px"})}>Radio label</Radio>
                    </RadioGroup>
                </FormControl>
            </div>
        </div>
    )
}