import React, { useState } from 'react'
import { FormControl } from '../../Form-control';
import { DocDropdown as Dropdown, IPropTypes } from './DropdownDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { Button } from '../../Button';

export default {
    title: 'Components/Form/Dropdown',
    component: Dropdown,
    parameters: {
        docs: {
            source: {
                type: 'code'
            },
        }
    }
}

const options = [
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
];

export const PresetSelect = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown select">
                <Dropdown {...args}
                    id="epo-dropdown-97586"
                    name="epo-dropdown-97586"
                    preset={'select'}
                    value={value}
                    onChange={(params) => setValue(params.value)}
                    options={options}
                />
            </FormControl>
        </div>
    )
}
export const PresetCombo = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown combo">
                <Dropdown {...args}
                    id="epo-dropdown-97586"
                    name="epo-dropdown-97586"
                    preset={'combo'}
                    placeholder="Placeholder..."
                    value={value}
                    onChange={(params) => setValue(params.value)}
                    options={options}
                />
            </FormControl>
        </div>
    )
}
export const PresetMulti = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown multi-select">
                <Dropdown {...args}
                    id="epo-dropdown-97586"
                    name="epo-dropdown-97586"
                    preset={'multi'}
                    placeholder="Placeholder..."
                    value={value}
                    onChange={(params) => setValue(params.value)}
                    options={options}
                />
            </FormControl>
        </div>
    )
}
export const PresetMultiTags = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown multi-select with tags">
                <Dropdown {...args}
                    id="epo-dropdown-97586"
                    name="epo-dropdown-97586"
                    preset={'multi-tags'}
                    placeholder="Placeholder..."
                    value={value}
                    onChange={(params) => setValue(params.value)}
                    options={options}
                />
            </FormControl>
        </div>
    )
}
/* export const PresetCreatable = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown creatable">
                <Dropdown {...args}
                    id="epo-dropdown-97586"
                    name="epo-dropdown-97586"
                    preset={'creatable'}
                    clearable
                    value={value}
                    onChange={(params) => setValue(params.value)}
                    options={options}
                />
            </FormControl>
        </div>
    )
} */