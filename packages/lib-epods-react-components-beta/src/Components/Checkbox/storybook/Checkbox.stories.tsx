import React, { useState } from 'react'
import { DocCheckbox as Checkbox, IPropTypes } from './CheckboxDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { useStyletron } from '../../../Themes'
import { FormControl } from '../../Form-control'


export default {
    title: 'Components/Form/Checkbox',
    component: Checkbox,
    argTypes: {checked: { table: { category: 'Theming and layout' } },
    disabled: { table: { category: 'Theming and layout' } },
    error: { table: { category: 'Theming and layout' } },
    isIndeterminate: { table: { category: 'Theming and layout' } },
    labelPlacement: { table: { category: 'Theming and layout' } },
	checkmarkIcon: { table: { category: 'Theming and layout' } },
	checkmarkIconActive: { table: { category: 'Theming and layout' } },
    children: { table: { category: 'Content' } },
    description: { table: { category: 'Content' } },
    autoFocus: { table: { category: 'Content' } },
    inputRef: { table: { category: 'Element attributes' } },
    name: { table: { category: 'Element attributes' } },
    required: { table: { category: 'Element attributes' } },
    title: { table: { category: 'Element attributes' } },
    className: { table: { category: 'Element attributes' } },
    id: { table: { category: 'Element attributes' } },
    key: { table: { category: 'Element attributes' } },
    'aria-attrs': { table: { category: 'Element attributes' } },
    'data-attrs': { table: { category: 'Element attributes' } },
    onBlur: { table: { category: 'Events' }, action: 'onBlur' },
    onChange: { table: { category: 'Events' }, action: 'onChange' },
    onFocus: { table: { category: 'Events' }, action: 'onFocus' },
    onMouseDown: { table: { category: 'Events' } },
    onMouseUp: { table: { category: 'Events' } },
    onMouseEnter: { table: { category: 'Events' } },
    onMouseLeave: { table: { category: 'Events' } },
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
                component: 'Checkboxes are used to provide users with multiple options for selection in a series of options. When used as a toggle they allow the user to make a binary choice usually (but not limited) in the form of a yes/no or on/off suggestion. Toggles are often used in product settings or as filter options. When engaged (on), Base Web toggles are colored and when disengaged (off) they’re grey.'
            }
        }
    }
}

export const Info = (args: IPropTypes) => {
    const [value, setValue] = useState(true);
    return (
        <>
            <Checkbox {...args} aria-label="Checkbox label" data-ds="custom attr" className="test-class"
                id="test-id" name="test-name"
                description={args.description || "Medium description. Medium description. Medium description"}
                checked={value}
                onChange={(e: any) => { setValue(e.target.checked); args.onChange && args.onChange(e) }} >
                {args.children || "Checkbox label"}
            </Checkbox>
        </>)
}
export const VerticalLayout = (args: IPropTypes) => {
    const [value, setValue] = useState(true);
    return (
        <div style={{ display: 'flex', width: '900px' }}>
            <div style={{ width: '300px' }}>
                <FormControl label="Default:"><>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} aria-label="Checkbox label" 
                            description={args.description || "Short Description"}>
                            {args.children || "Long label. Very long label. Very very long label."}
                        </Checkbox>
                    </div>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Medium description. Medium description. Medium description"}
                            checked
                        >
                            {args.children || "Medium label. Medium label."}
                        </Checkbox>
                    </div>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Long description. Long description. Long description. Long description. Long description"}
                            isIndeterminate
                        >
                            {args.children || "Short label"}
                        </Checkbox>
                    </div>
                </></FormControl>
            </div>
            <div style={{ width: '300px' }}>
                <FormControl label="Error:"><>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} error  aria-label="Checkbox label"
                            description={args.description || "Short Description"}>
                            {args.children || "Long label. Very long label. Very very long label."}
                        </Checkbox>
                    </div>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Medium description. Medium description. Medium description"}
                            checked error
                        >
                            {args.children || "Medium label. Medium label."}
                        </Checkbox>
                    </div>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Long description. Long description. Long description. Long description. Long description"}
                            isIndeterminate error
                        >
                            {args.children || "Short label"}
                        </Checkbox>
                    </div>
                </></FormControl>
            </div>
            <div style={{ width: '300px' }}>
                <FormControl label="Disabled:"><>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} disabled  aria-label="Checkbox label"
                        description={args.description || "Short Description"}>
                            {args.children || "Long label. Very long label. Very very long label."}
                        </Checkbox>
                    </div>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Medium description. Medium description. Medium description"}
                            checked disabled
                        >
                            {args.children || "Medium label. Medium label."}
                        </Checkbox>
                    </div>
                    <div style={{ width: '300px' }}>
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Long description. Long description. Long description. Long description. Long description"}
                            isIndeterminate disabled
                        >
                            {args.children || "Short label"}
                        </Checkbox>
                    </div>
                </></FormControl>
            </div>
        </div>
    )
}

export const HorizontalLayout = (args: IPropTypes) => {
    return (<>
        <FormControl label="Default:">
            <div style={{ display: 'flex', width: '900px' }}>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args}  aria-label="Checkbox label"
                        description={args.description || "Short Description"}>
                        {args.children || "Long label. Very long label. Very very long label."}
                    </Checkbox>
                </div>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} aria-label="Checkbox label"
                        description={args.description || "Medium description. Medium description. Medium description"}
                        checked
                    >
                        {args.children || "Medium label. Medium label."}
                    </Checkbox>
                </div>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} aria-label="Checkbox label"
                        description={args.description || "Long description. Long description. Long description. Long description. Long description"}
                        isIndeterminate
                    >
                        {args.children || "Short label"}
                    </Checkbox>
                </div>
            </div>
        </FormControl>
        <FormControl label="Error:">
            <div style={{ display: 'flex', width: '900px' }}>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} error  aria-label="Checkbox label"
                        description={args.description || "Short Description"}>
                        {args.children || "Long label. Very long label. Very very long label."}
                    </Checkbox>
                </div>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} aria-label="Checkbox label"
                        description={args.description || "Medium description. Medium description. Medium description"}
                        checked error
                    >
                        {args.children || "Medium label. Medium label."}
                    </Checkbox>
                </div>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} aria-label="Checkbox label"
                        description={args.description || "Long description. Long description. Long description. Long description. Long description"}
                        isIndeterminate error
                    >
                        {args.children || "Short label"}
                    </Checkbox>
                </div>
            </div>
        </FormControl>
        <FormControl label="Disabled:">
            <div style={{ display: 'flex', width: '900px' }}>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} disabled  aria-label="Checkbox label"
                    description={args.description || "Short Description"}>
                        {args.children || "Long label. Very long label. Very very long label."}
                    </Checkbox>
                </div>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} aria-label="Checkbox label"
                        description={args.description || "Medium description. Medium description. Medium description"}
                        checked disabled
                    >
                        {args.children || "Medium label. Medium label."}
                    </Checkbox>
                </div>
                <div style={{ width: '300px' }}>
                    <Checkbox {...args} aria-label="Checkbox label"
                        description={args.description || "Long description. Long description. Long description. Long description. Long description"}
                        isIndeterminate disabled
                    >
                        {args.children || "Short label"}
                    </Checkbox>
                </div>
            </div>
        </FormControl>
    </>
    )
}


export const CustomWithIcons = (args: IPropTypes) => {
    const [checkA, setCheckA] = useState(false);
    const [checkB, setCheckB] = useState(true);
    return (
        <div style={{ width: '25px' }}>
            <div>
                <Checkbox aria-label="Checkbox label"
                    checked={checkA}
                    onChange={(e: any) => {
                        const target = e.target as HTMLInputElement;
                        setCheckA(target.checked);
                    }}
                    checkmarkIcon="star"
                />
            </div>
            <div>
                <Checkbox aria-label="Checkbox label"
                    checked={checkB}
                    onChange={(e: any) => {
                        const target = e.target as HTMLInputElement;
                        setCheckB(target.checked);
                    }}
                    checkmarkIcon="star"
                    checkmarkIconActive="purple"
                />
            </div>
        </div>
    )
}

export const NestedGroupLayout = (args: IPropTypes) => {
    const [checkA, setCheckA] = useState(false);
    const [checkB, setCheckB] = useState(true);

    const allChecked = () => (checkA && checkB)
    const isIndeterminate = () => (checkA || checkB)
    const [css, theme] = useStyletron();

    const placement = () => {
        return args.labelPlacement == "left" 
            ? {paddingRight: 'var(--epods--space-inset-l)'} 
            : {paddingLeft: 'var(--epods--space-inset-l)'}
    }
    return (<>
        <div style={{ display: 'inline-block', width: '300px' }}>
            <FormControl label="Default:">
                <div>
                    <Checkbox {...args} aria-label="Checkbox label"
                        description={args.description || "Medium description. Medium description. Medium description"}
                        onChange={(e: any) => {
                            const target = e.target as HTMLInputElement;
                            setCheckA(target.checked);
                            setCheckB(target.checked);
                        }}
                        isIndeterminate={(checkA || checkB)}
                        checked={(checkA && checkB)}
                    >
                        Indeterminate checkbox if not all subcheckboxes are checked
                    </Checkbox>
                    <div style={{ ...placement() }}>
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Medium description. Medium description. Medium description"}
                            checked={checkA}
                            onChange={(e: any) => {
                                const target = e.target as HTMLInputElement;
                                setCheckA(target.checked);
                            }}
                        >
                            First subcheckbox
                        </Checkbox> 
                        <Checkbox {...args} aria-label="Checkbox label"
                            description={args.description || "Medium description. Medium description. Medium description"}
                            checked={checkB}
                            onChange={(e: any) => {
                                const target = e.target as HTMLInputElement;
                                setCheckB(target.checked);
                            }}
                        >
                            Second subcheckbox
                        </Checkbox>
                    </div>
                </div>
            </FormControl>
        </div>
        <div style={{ display: 'inline-block', width: '300px' }}>
            <FormControl label="Error:">
                <div>
                    <Checkbox  {...args} aria-label="Checkbox label"
                        description="Description with a not so quite long text, keep going"
                        error
                        onChange={(e: any) => {
                            const target = e.target as HTMLInputElement;
                            setCheckA(target.checked);
                            setCheckB(target.checked);
                        }}
                        isIndeterminate={(checkA || checkB)}
                        checked={(checkA && checkB)}
                    >
                        Indeterminate checkbox if not all subcheckboxes are checked
                    </Checkbox>
                    <div style={{ ...placement() }}>
                        <Checkbox  {...args} aria-label="Checkbox label"
                            description="Description with a not so quite long text, keep going"
                            error
                            checked={checkA}
                            onChange={(e: any) => {
                                const target = e.target as HTMLInputElement;
                                setCheckA(target.checked);
                            }}
                        >
                            First subcheckbox
                        </Checkbox>
                        <Checkbox  {...args} aria-label="Checkbox label"
                            description="Description with a not so quite long text, keep going"
                            error
                            checked={checkB}
                            onChange={(e: any) => {
                                const target = e.target as HTMLInputElement;
                                setCheckB(target.checked);
                            }}
                        >
                            Second subcheckbox
                        </Checkbox>
                    </div>
                </div>
            </FormControl>
        </div>
        <div style={{ display: 'inline-block', width: '300px' }}>
            <FormControl label="Disabled:">
                <div>
                    <Checkbox {...args}  aria-label="Checkbox label"
                        description="Description with a not so quite long text, keep going"
                        disabled
                        onChange={(e: any) => {
                            const target = e.target as HTMLInputElement;
                            setCheckA(target.checked);
                            setCheckB(target.checked);
                        }}
                        isIndeterminate={(checkA || checkB)}
                        checked={(checkA && checkB)}
                    >
                        Indeterminate checkbox if not all subcheckboxes are checked
                    </Checkbox>
                    <div style={{ ...placement() }}>
                        <Checkbox {...args}  aria-label="Checkbox label"
                            description="Description with a not so quite long text, keep going"
                            disabled
                            checked={checkA}
                            onChange={(e: any) => {
                                const target = e.target as HTMLInputElement;
                                setCheckA(target.checked);
                            }}
                        >
                            First subcheckbox
                        </Checkbox>
                        <Checkbox {...args}  aria-label="Checkbox label"
                            description="Description with a not so quite long text, keep going"
                            disabled
                            checked={checkB}
                            onChange={(e: any) => {
                                const target = e.target as HTMLInputElement;
                                setCheckB(target.checked);
                            }}
                        >
                            Second subcheckbox
                        </Checkbox>
                    </div>
                </div>
            </FormControl>
        </div>
    </>
    )
}