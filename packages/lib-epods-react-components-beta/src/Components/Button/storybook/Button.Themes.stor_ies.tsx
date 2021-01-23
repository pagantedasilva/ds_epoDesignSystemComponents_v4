import React from 'react'
/* import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import MemoButton, { DocButton as Button, IPropTypes } from './ButtonDoc'
import '@epo/css-framework-alpha/lib/index.min.css'

const engine = new Styletron({ prefix: 'epo-button-' });

const Story = (args: IPropTypes) => (
    <StyletronProvider value={engine}>
        <Button {...args} />
    </StyletronProvider>
)

export default {
    title: 'Components/Basic/Button/Theming and layout',
    // argTypes: { onClick: { action: 'clicked' } }
    parameters: {
        actions: {
            argTypesRegex: '^on.*',
            handles: ['mouseover', 'click .btn']
        },
        docs: {
            source: {
                // type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: `
Buttons provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.
                `
            }
        }
    },
}

export const Default = Story.bind({});
Default.args = { theme: "default", isSelected: false, disabled: false, children: "Default button" }
Default.parameters = {
    docs: {
        description: {
            story: 'Primary and medium size by default'
        }
    },
};

export const Primary = Story.bind({});
Primary.args = { theme: "primary", children: "Primary" }
Primary.parameters = {
    docs: {
        description: {
            story: 'Only one primary button per interactuable area'
        }
    },
};

export const Secondary = Story.bind({});
Secondary.args = { theme: "secondary", children: "Secondary" }
Secondary.parameters = {
    docs: {
        description: {
            story: 'Description ...'
        }
    },
};

export const Tertiary = Story.bind({});
Tertiary.args = { theme: "tertiary", children: "Tertiary" }
Tertiary.parameters = {
    docs: {
        description: {
            story: 'Description ... ...'
        }
    },
};

export const Bluebrand = Story.bind({});
Bluebrand.args = { theme: "bluebrand", children: "Blue-brand" }
Bluebrand.parameters = {
    docs: {
        description: {
            story: 'Description ... ... ...'
        }
    },
};
 */