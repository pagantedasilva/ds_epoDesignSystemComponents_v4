import React, { useState } from 'react'
import { Button } from '../../Button'
import MemoPanel, { DocPanel as Panel, IPropTypes } from './PanelDoc'

export default {
    title: 'Information/Panel',
    component: Panel,
    argTypes: {
        'aria-attrs': { table: { category: 'Element attributes' } },
        'data-attra': { table: { category: 'Element attributes' } },
        id: { table: { category: 'Element attributes' } },
        className: { table: { category: 'Element attributes' } },
        HtmlKey: { table: { category: 'Element attributes' } },
        HtmlRef: { table: { category: 'Element attributes' } },
        HtmlTitle: { table: { category: 'Element attributes' } },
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

export const Info = ({...args }: IPropTypes) => (
    <Panel {...args} />
)

export const CustomPanel = ({...args }: IPropTypes) => (
    <Panel
        {...args}
        title={"Here the title"}
    >
        Panel content
    </Panel>
)

export const Variants = (args: IPropTypes) => {
    const [value, setValue] = useState(false);

    return (
        <Panel
            {...args}
            onChange={(e: any) => setValue(e.expanded)}
            title={(<div style={{ display: "flex", justifyContent: "space-between", alignItems: 'center', width: "100%" }}>
                        <div>Here the title</div>
                        <div style={{display: "flex", justifyContent: "justify-content", alignItems: 'center'}}>
                            <p className="m-0" style={{color: "black"}}>{ value ? "" : "Some sumary "}</p>
                            <Button theme="secondary" className="ml-s" onClick={(e: any) => {
                                e.stopPropagation();}}>
                                action
                            </Button>
                        </div>
                    </div>)}
        >
            Panel content
        </Panel>
    )
}




