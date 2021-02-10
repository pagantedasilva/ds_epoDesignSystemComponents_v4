import React from 'react'
import MemoProgressBar, { DocProgressBar as ProgressBar, IPropTypes } from './ProgressBarDoc'

export default {
    title: 'Components/Information/ProgressBar',
    component: ProgressBar,
    argTypes: {
        value:      { table: { category: 'Progress control' } },
        successValue:      { table: { category: 'Progress control' } },
        steps:      { table: { category: 'Progress control' } },
        infinite:  { table: { category: 'Theming and layout' } },
        size:  { table: { category: 'Theming and layout' } },
        barcolor:  { table: { category: 'Theming and layout' } },
        spacing:  { table: { category: 'Theming and layout' } },
        showLabel:      { table: { category: 'Content' } },
        getProgressLabel:      { table: { category: 'Content' } },
        className:       { table: { category: 'Element attributes' } },
        "aria-attrs":       { table: { category: 'Element attributes' } },
        "data-attrs":       { table: { category: 'Element attributes' } },
    },
    parameters: {
        docs: {
            source: {
               type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: 'ProgressBars provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.'
            }
        }
    }
}

export const Info = ({...args }: IPropTypes) => (
    <ProgressBar {...args} />
)

export const Basic = ({...args }: IPropTypes) => (
    <ProgressBar
        {...args}
        value={20}
    />
)

export const WithLabel = ({...args }: IPropTypes) => (
    <ProgressBar
        {...args}
        value={20}
        showLabel={true}

    />
)

export const CustomLabel = ({...args }: IPropTypes) => (
    <ProgressBar
        {...args}
        value={20}
        showLabel={true}
        getProgressLabel={(currentValue: any, successValue: any) => {
            return (<>{currentValue}mb out of {successValue}mb downloaded</>)
        }}

    />
)

export const CustomLayoutLabel = ({...args }: IPropTypes) => (
    <ProgressBar
        {...args}
        value={20}
        showLabel
        getProgressLabel={(currentValue: any, successValue: any) => {
            return (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div> {currentValue}mb out of {successValue}mb downloaded </div>
                    <div> {currentValue * 100 / successValue}% </div>
                </div>
            )
        }}
    />
)

export const WithIndicator = ({...args }: IPropTypes) => (
    <ProgressBar
        {...args}
        value={20}
        size="large"
    />
)





