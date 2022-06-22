import React from "react";

export const argTypes = {
    language: { table: { category: 'Layout' }, defaultValue: "EN" },
    phase: { table: { category: 'Layout' }, defaultValue: "search" },
    procedureType: { table: { category: 'Layout' }, defaultValue: "PCT" },
    number: { table: { category: 'Layout' }, defaultValue: "1234 567 89" },
    dossierNumber: { table: { category: 'Layout' } },
    applicationNumberCopyCallback: { table: { category: 'Control' } },
    dossierNumberCopyCallback: { table: { category: 'Control' } },
    phaseProps: { table: { category: 'Control' } },
    dossierNumberProps: { table: { category: 'Control' } },
    languageProps: { table: { category: 'Control' } },
    contextMenu: { table: { disable: true } },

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