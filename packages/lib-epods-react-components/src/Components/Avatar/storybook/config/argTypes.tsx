import React from "react";

export const argTypes = {
    name: {
        description: 'Name of the component',
        name: <>
            <h5 className="m-0 mb-xs">name</h5>
            <div>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Content',
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: { type: 'text' },
        defaultValue: 'Florinel Maierean'
    },
    src: {
        description: 'Image of the avatar',
        name: <>
            <h5 className="m-0 mb-xs">src<small style={{ color: '#666' }}>{'(image url)'}</small></h5>
            <div>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Content',
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'undefined',
            }
        },
        control: { type: 'text' },
    },

    size: {
        description: 'Defines the size variant of the component',
        defaultValue: undefined,
        name: <>
            <h5 className="m-0 mb-xs">size</h5>
            <div>
                <span className="table-tag">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                summary: "String",
            },
            defaultValue: {
                summary: 'default',
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'text',
        }
    },
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    // name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
    story: { table: { disable: true }, hide: true },
}