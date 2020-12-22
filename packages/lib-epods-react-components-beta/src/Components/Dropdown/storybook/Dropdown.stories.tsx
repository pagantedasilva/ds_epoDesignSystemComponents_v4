import React from 'react'
import { Provider as StyletronProvider } from 'styletron-react';
import { FormControl } from '../../Form-control';
import { DocDropdown as Dropdown, IPropTypes } from './DropdownDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { engine } from '../../../../.storybook/StyletronEngine';


export default {
    title: 'Components/Form/Dropdown',
    component: Dropdown,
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
                component: 'Dropdownes are used to provide users with multiple options for selection in a series of options. When used as a toggle they allow the user to make a binary choice usually (but not limited) in the form of a yes/no or on/off suggestion. Toggles are often used in product settings or as filter options. When engaged (on), Base Web toggles are colored and when disengaged (off) they’re grey.' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => (
    <StyletronProvider value={engine}>
        <FormControl label="Dropdown example">
            <Dropdown {...args} id="epo-dropdown-97586"></Dropdown>
        </FormControl>
    </StyletronProvider>
)