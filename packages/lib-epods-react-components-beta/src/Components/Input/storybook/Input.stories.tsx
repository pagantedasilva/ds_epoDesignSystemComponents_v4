import React, { useState } from 'react'

import { DocInput as Input, IPropTypes } from './InputDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { FormControl } from '../../Form-control';
import { Button } from '../../Button';


export default {
    title: 'Components/Form/Input',
    component: Input,
    argTypes: {
        value:     {},
        clearable:     { table: { category: 'Theme and layout' } },
        disabled:     { table: { category: 'Theme and layout' } },
        readonly:     { table: { category: 'Theme and layout' } },
        size:     { table: { category: 'Theme and layout' } },
        iconBefore:     { table: { category: 'Theme and layout' } },
        iconAfter:     { table: { category: 'Theme and layout' } },
        placeholder:     { table: { category: 'Theme and layout' } },
        positive:     { table: { category: 'Theme and layout' } },
        error:     { table: { category: 'Theme and layout' } },
        type:     { table: { category: 'Theme and layout' } },
        clearOnEscape:     { table: { category: 'Options' } },
        inputMode:     { table: { category: 'Options' } },
        pattern:     { table: { category: 'Options' } },
        required:     { table: { category: 'Options' } },
        autoComplete:     { table: { category: 'Options' } },
        autoFocus:     { table: { category: 'Options' } },
        max:     { table: { category: 'Options' } },
        maxLength:     { table: { category: 'Options' } },
        min:     { table: { category: 'Options' } },
        onBlur:     { table: { category: 'Events' } },
        onChange:     { table: { category: 'Events' } },
        onFocus:     { table: { category: 'Events' } },
        onKeyDown:     { table: { category: 'Events' } },
        onKeyPress:     { table: { category: 'Events' } },
        onKeyUp:     { table: { category: 'Events' } },
        id:     { table: { category: 'HTML attributes' } },
        name:     { table: { category: 'HTML attributes' } },
        inputRef:     { table: { category: 'HTML attributes' } },
        className:     { table: { category: 'HTML attributes' } },
        'aria-errormessage':     { table: { category: 'HTML attributes' } },
        'aria-describedby':     { table: { category: 'HTML attributes' } },
        'aria-label':     { table: { category: 'HTML attributes' } },
        'aria-labelledby':     { table: { category: 'HTML attributes' } },
    },
    parameters: {
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
        docs: {
            source: {
              type: 'code' // It shows all code of story not only the button definition
            },
            description: { 
                component: 'Inputes are used to provide users with multiple options for selection in a series of options. When used as a toggle they allow the user to make a binary choice usually (but not limited) in the form of a yes/no or on/off suggestion. Toggles are often used in product settings or as filter options. When engaged (on), Base Web toggles are colored and when disengaged (off) they’re grey.' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => {
	const [value, setValue] = useState("Default");
    return (
        <Input
            {...args}
            tabIndex={0}
            value={value}
            aria-label="Real label"
            onChange={(e: any) => setValue(e.target.value)}
            className="w-8-24"
        />
    )
}

export const Base = (args: IPropTypes) => {
    return (
        <div className="d-flex flex-wrap">
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} disabled>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" readonly />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} error>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} positive>
                    <Input {...args}  placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
        </div>
    )
}
export const Icons = (args: IPropTypes) => {
    return (
        <div className="d-flex flex-wrap">
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} disabled>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" readonly iconBefore="search" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} error>
                    <Input {...args} iconBefore="search" placeholder="Placeholder" aria-label="Real label"/>
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} positive>
                    <Input {...args} iconBefore="search"  placeholder="Placeholder" aria-label="Real label"/>
                </FormControl>
            </div>
        </div>
    )
}
export const Number = (args: IPropTypes) => {
    return (
        <div className="d-flex flex-wrap">
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" type="number" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} disabled>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" type="number" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" readonly type="number" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} error>
                    <Input {...args} type="number" placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} positive>
                    <Input {...args} type="number"  placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
        </div>
    )
}
export const Password = (args: IPropTypes) => {
    return (
        <div className="d-flex flex-wrap">
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" type="password" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} disabled>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" type="password" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" readonly type="password" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} error>
                    <Input {...args} type="password" placeholder="Placeholder" aria-label="Real label"/>
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} positive>
                    <Input {...args} type="password"  placeholder="Placeholder" aria-label="Real label"/>
                </FormControl>
            </div>
        </div>
    )
}
export const Color = (args: IPropTypes) => {
    return (
        <div className="d-flex flex-wrap">
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" type="color" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} disabled>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" type="color" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'}>
                    <Input {...args} placeholder="Placeholder" aria-label="Real label" readonly type="color" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} error>
                    <Input {...args} type="color" placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
            <div className="w-6-24 pr-m">
                <FormControl label={'label'} caption={() => 'caption'} positive>
                    <Input {...args} type="color"  placeholder="Placeholder" aria-label="Real label" />
                </FormControl>
            </div>
        </div>
    )
}
export const Demo = (args: IPropTypes) => {
	const [value, setValue] = useState("Default");
    return (
        <div className="p-m">
			<Input
				placeholder="Placeholder"
				clearable
				value={value}
				aria-label="Real label"
				onChange={(e: any) => setValue(e.target.value)}
                iconBefore="search"
                className="w-8-24"
			/>
			<p>
				<b>Value: </b> {value}
			</p>
			<Button onClick={() => setValue('Value changed!')}>Change value from external event</Button>
		</div>
    )
}