import React from "react";

export const argTypes = {
    name: {
        table: { category: 'Content' },
        control: { type: 'text' },
        defaultValue: 'Florinel Maierean'
    },
    size: {
        table: { category: 'Content' },
        control: { type: 'text' }, name: <>{'size'} <small style={{ color: '#666' }}>{'(e.g.: 50px)'}</small></>
    },
    src: {
        table: { category: 'Content' },
        control: { type: 'text' }, name: <>{'src'} <small style={{ color: '#666' }}>{'(image url)'}</small></>
    },
    theme: {
        description: 'Defines the variant of the component',
        defaultValue: 'primary',
        name: <>
            <h5 className="m-0 mb-xs">theme</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                summary: "String",
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'primary',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['primary', 'secondary', 'tertiary', 'toggle', 'tertiary-phantom', 'toggle-phantom']
        }
    },
    story: { table: { disable: true }, hide: true },
}