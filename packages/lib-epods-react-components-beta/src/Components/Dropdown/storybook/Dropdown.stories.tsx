import React, { useState } from 'react'
import { FormControl } from '../../Form-control';
import { DocDropdown as Dropdown, IPropTypes } from './DropdownDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { MIcon } from '../../Icon';
import { useStyletron } from '../../../Themes';


export default {
<<<<<<< HEAD
	title: 'Form/Dropdown',
	component: Dropdown,
	argTypes: {
		preset: { table: { category: 'Theming and layout' } },
		error: { table: { category: 'Theming and layout' } },
		positive: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		readonly: { table: { category: 'Theming and layout' } },
		placeholder: { table: { category: 'Theming and layout' } },
		textMultiSummary: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' } },
		clearable: { table: { category: 'Theming and layout' } },
		isLoading: { table: { category: 'Theming and layout' } },
		maxDropdownHeight: { table: { category: 'Theming and layout' } },
		itemBefore: { table: { category: 'Theming and layout' } },
		itemAfter: { table: { category: 'Theming and layout' } },
		icon: { table: { category: 'Theming and layout' } },
		autoFocus: { table: { category: 'Interaction' } },
		backspaceRemoves: { table: { category: 'Interaction' } },
		closeOnSelect: { table: { category: 'Interaction' } },
		creatable: { table: { category: 'Interaction' } },
		deleteRemoves: { table: { category: 'Interaction' } },
		openOnClick: { table: { category: 'Interaction' } },
		escapeClearsValue: { table: { category: 'Interaction' } },
		startOpen: { table: { category: 'Interaction' } },
		multi: { table: { category: 'Interaction' } },
		noResultsMsg: { table: { category: 'Interaction' } },
		searchable: { table: { category: 'Interaction' } },
		type: { table: { category: 'Interaction' } },
		badge: { table: { category: 'Interaction' } },
		getOptionLabel: { table: { category: 'Events' } },
		getValueLabel: { table: { category: 'Events' } },
		onBlur: { table: { category: 'Events' } },
		onBlurResetsInput: { table: { category: 'Events' } },
		onChange: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		onInputChange: { table: { category: 'Events' } },
		onCloseResetsInput: { table: { category: 'Events' } },
		onSelectResetsInput: { table: { category: 'Events' } },
		onOpen: { table: { category: 'Events' } },
		onClose: { table: { category: 'Events' } },
		mountNode: { table: { category: 'Control' } },
		options: { table: { category: 'Control' } },
		required: { table: { category: 'Control' } },
		value: { table: { category: 'Control' } },
		filterOptions: { table: { category: 'Control' } },
		filterOutSelected: { table: { category: 'Control' } },
		labelKey: { table: { category: 'Control' } },
		valueKey: { table: { category: 'Control' } },
		backspaceClearsInputValue: { table: { category: 'Control' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		name: { table: { category: 'Input item properties' } },
		controlRef: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
		PopoverProps: { table: { category: 'Popover item properties' } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};
=======
    title: 'Form/Dropdown',
    component: Dropdown,
    argTypes: {
        
        preset:  { table: { category: 'Theming and layout' } },
        error:  { table: { category: 'Theming and layout' } },
        positive:  { table: { category: 'Theming and layout' } },
        disabled:  { table: { category: 'Theming and layout' } },
        readonly:  { table: { category: 'Theming and layout' } },
        placeholder:  { table: { category: 'Theming and layout' } },
        textMultiSummary:  { table: { category: 'Theming and layout' } },
        size:  { table: { category: 'Theming and layout' } },
        clearable:  { table: { category: 'Theming and layout' } },
        isLoading:  { table: { category: 'Theming and layout' } },
        maxDropdownHeight:  { table: { category: 'Theming and layout' } },
        itemBefore:  { table: { category: 'Theming and layout' } },
        itemAfter:  { table: { category: 'Theming and layout' } },
        icon:  { table: { category: 'Theming and layout' } },
        name:       { table: { category: 'Element attributes' } },
        className:       { table: { category: 'Element attributes' } },
        'aria-label':       { table: { category: 'Element attributes' } },
        'aria-errormessage':       { table: { category: 'Element attributes' } },
        'aria-describedby':       { table: { category: 'Element attributes' } },
        'aria-labelledby':       { table: { category: 'Element attributes' } },
        id:       { table: { category: 'Element attributes' } },
        
        mountNode:      { table: { category: 'Control' } },
        options:      { table: { category: 'Control' } },
        required:      { table: { category: 'Control' } },
        value:      { table: { category: 'Control' } },
        filterOptions:      { table: { category: 'Control' } },
        filterOutSelected:      { table: { category: 'Control' } },
        labelKey:      { table: { category: 'Control' } },
        valueKey:      { table: { category: 'Control' } },
        autoFocus:      { table: { category: 'Interaction' } },
        backspaceRemoves:      { table: { category: 'Interaction' } },
        closeOnSelect:      { table: { category: 'Interaction' } },
        creatable:      { table: { category: 'Interaction' } },
        deleteRemoves:      { table: { category: 'Interaction' } },
        openOnClick:      { table: { category: 'Interaction' } },
        escapeClearsValue:      { table: { category: 'Interaction' } },
        startOpen:      { table: { category: 'Interaction' } },
        multi:      { table: { category: 'Interaction' } },
        noResultsMsg:      { table: { category: 'Interaction' } },
        searchable:      { table: { category: 'Interaction' } },
        type:      { table: { category: 'Interaction' } },
        badge:  { table: { category: 'Interaction' } },
        getOptionLabel:      { table: { category: 'Events' } },
        getValueLabel:      { table: { category: 'Events' } },
        onBlur:      { table: { category: 'Events' } },
        onBlurResetsInput:      { table: { category: 'Events' } },
        onChange:      { table: { category: 'Events' } },
        onFocus:      { table: { category: 'Events' } },
        onInputChange:      { table: { category: 'Events' } },
        onCloseResetsInput:      { table: { category: 'Events' } },
        onSelectResetsInput:      { table: { category: 'Events' } },
        onOpen:      { table: { category: 'Events' } },
        onClose:      { table: { category: 'Events' } },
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
                component: '' 
            } 
        }
    }
}
>>>>>>> 2f5b04a502c3c62e64496474a0dd7ea7f5c45d43

export const Info = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [css, theme] = useStyletron();
    return (
            <FormControl 
            caption="Optional help text"
            label={<>Dropdown example <span className="regular">(optional)</span></>}>
                <Dropdown 
                    className={css({maxWidth: "400px"})}  
                    id="epo-dropdown-97586"
                    value={value}
                    onChange={(params) => setValue(params.value)}
                    options={options}
                    {...args}>
                </Dropdown>
            </FormControl>
    )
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
                    {...args}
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
                    {...args}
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
                    value={value}
                    onChange={(params) => setValue(params.value)}
                    options={options}
                    {...args}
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
                    {...args}
                />
            </FormControl>
        </div>
    )
}

export const ItemBeforeDependingOnStatus = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
    const beforeOptions = {
        default: (
            <span style={{ paddingRight: '8px' }}>
                <MIcon icon="check" color="transparent" />
            </span>
        ),
        selected: (
            <span style={{ paddingRight: '8px' }}>
                <MIcon icon="check" color="var(--epods--color-primary)" />
            </span>
        ),
    };
    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown multi-select with tags">
			<Dropdown
				labelKey="label"
				valueKey="id"
				searchable={false}
				clearable={false}
				itemBefore={beforeOptions}
                value={value}
                onChange={(params) => setValue(params.value)}
                options={options}
                {...args}
			/>
            </FormControl>
        </div>
    )
}

export const ItemBeforeDependingOnLabelInfo = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);

    const beforeOptions = (color: string) => {
        return {
            marginRight: '8px',
            height: '16px',
            width: '16px',
            borderRadius: '4px',
            display: 'inline-block',
            backgroundColor: color,
            border: '1px solid #999',
        };
    };
    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown multi-select with tags">
			<Dropdown
				options={[
					{
						label: 'BAliceBlue',
						id: '#F0F8FF',
						before: <span style={beforeOptions('#F0F8FF')}></span>,
					},
					{
						label: 'AntiqueWhite',
						id: '#FAEBD7',
						before: <span style={beforeOptions('#FAEBD7')}></span>,
					},
					{ label: 'Aqua', id: '#00FFFF', before: <span style={beforeOptions('#00FFFF')}></span> },
					{ label: 'Aquamarine', id: '#7FFFD4', before: <span style={beforeOptions('#7FFFD4')}></span> },
					{ label: 'Azure', id: '#F0FFFF', before: <span style={beforeOptions('#F0FFFF')}></span> },
					{ label: 'Beige', id: '#F5F5DC', before: <span style={beforeOptions('#F5F5DC')}></span> },
				]}
				labelKey="label"
				valueKey="id"
				searchable={false}
				clearable={false}
                value={value}
                onChange={(params) => setValue(params.value)}
                {...args}
			/>
            </FormControl>
        </div>
    )
}
export const ItemAfterDependingOnLabelInfo = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);
    const afterOptions = (color: string) => {
        return {
            marginRight: '8px',
            height: '16px',
            width: '16px',
            borderRadius: '4px',
            display: 'inline-block',
            backgroundColor: color,
            border: '1px solid #999',
        };
    };

    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown multi-select with tags">
			<Dropdown
				options={[
					{
						label: 'BAliceBlue',
						id: '#F0F8FF',
						after: (
							<>
								<span style={afterOptions('#F0F8FF')}></span> #00FFFF
							</>
						),
					},
					{
						label: 'AntiqueWhite',
						id: '#FAEBD7',
						after: (
							<>
								<span style={afterOptions('#FAEBD7')}></span> #00FFFF
							</>
						),
					},
					{
						label: 'Aqua',
						id: '#00FFFF',
						after: (
							<>
								<span style={afterOptions('#00FFFF')}></span> #00FFFF
							</>
						),
					},
					{
						label: 'Aquamarine',
						id: '#7FFFD4',
						after: (
							<>
								<span style={afterOptions('#7FFFD4')}></span> #7FFFD4
							</>
						),
					},
					{
						label: 'Azure',
						id: '#F0FFFF',
						after: (
							<>
								<span style={afterOptions('#F0FFFF')}></span> #F0FFFF
							</>
						),
					},
					{
						label: 'Beige',
						id: '#F5F5DC',
						after: (
							<>
								<span style={afterOptions('#F5F5DC')}></span> #F5F5DC
							</>
						),
					},
				]}
				labelKey="label"
				valueKey="id"
				searchable={false}
				clearable={false}
                value={value}
                onChange={(params) => setValue(params.value)}
                {...args}
			/>
            </FormControl>
        </div>
    )
}
export const CustomValueLabel = (args: IPropTypes) => {
    const [value, setValue] = useState<{ label: string, id: string }[]>([{ label: 'Azure', id: '#F0FFFF' }]);

    const customValueLabel = ({ option }: any) => {
        const styles = (color: string) => {
            return {
                marginRight: '8px',
                height: '16px',
                width: '16px',
                borderRadius: '4px',
                display: 'inline-block',
                backgroundColor: color,
                border: '1px solid #999',
            };
        };
        return (
            <React.Fragment>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
                </div>
            </React.Fragment>
        );
    };

    return (
        <div style={{ width: '400px' }}>
            <FormControl label="Dropdown multi-select with tags">
			<Dropdown
				options={options}
				labelKey="label"
				valueKey="id"
				searchable={false}
				clearable={false}
				getValueLabel={customValueLabel}
                value={value}
                onChange={(params) => setValue(params.value)}
                {...args}
			/>
            </FormControl>
        </div>
    )
}
export const Variants = (args: IPropTypes) => {
    return (
        <div style={{ width: '400px' }}>
		<Dropdown
            options={options}
			labelKey="id"
			valueKey="color"
			searchable={false}
			clearable={false}
			positive={true}
		/>
		<br />
		<Dropdown
            options={options}
			labelKey="id"
			valueKey="color"
			searchable={false}
			clearable={false}
			error={true}
		/>
		<br />
		<Dropdown
            options={options}
			labelKey="id"
			valueKey="color"
			searchable={false}
			clearable={false}
			disabled
		/>
		<br />
		<Dropdown
            options={options}
			labelKey="id"
			valueKey="color"
			searchable={false}
			clearable={false}
			readonly={true}
		/>
        </div>
    )
}
export const Sizes = (args: IPropTypes) => {
    return (
        <div style={{ width: '400px' }}>
		<Dropdown
			size={"compact"}
            options={options}
			labelKey="id"
			valueKey="color"
			searchable={false}
			clearable={false}
		/>
		<br />
		<Dropdown
            options={options}
			labelKey="id"
			valueKey="color"
			searchable={false}
			clearable={false}
		/>
		<br />
		<Dropdown
            className=""
			size={"large"}
            options={options}
			labelKey="id"
			valueKey="color"
			searchable={false}
			clearable={false}
		/>
        </div>
    )
}