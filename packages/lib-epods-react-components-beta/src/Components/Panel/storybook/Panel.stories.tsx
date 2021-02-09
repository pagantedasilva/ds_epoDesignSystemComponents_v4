import React from 'react'
import { Button } from '../../Button'
import MemoPanel, { DocPanel as Panel, IPropTypes } from './PanelDoc'

export default {
    title: 'Components/Information/Panel',
    component: Panel,
    /* argTypes: {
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
    }, */
    parameters: {
        docs: {
            source: {
                type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: 'Panels provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.'
            }
        }
    }
}

export const Info = ({...args }: IPropTypes) => (
    <Panel {...args} />
)

export const CustomPanel = ({...args }: IPropTypes) => (
    
        <Panel
            {...args}
            title={(<div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                        <p className="m-0">asdf</p>
                        <Button onClick={(e: any) => {
                            e.stopPropagation();
                            alert("button on header")}}>
                            qwert
                        </Button>
                    </div>)}
        >
            Panel content
        </Panel>
)






