import React from "react";
import { DataTable } from '../../Components/Data-table';
import { Column } from '../../Components/Column';

export const FullProps = ({ argTypes }: any) => {
    let rows: any[] = [];

    Object.keys(argTypes).map(function (key, index) {
        if (!argTypes[key]?.hide) {
            rows.push({
                name: argTypes[key]?.name || key,
                description: argTypes[key]?.description,
                type: argTypes[key]?.table?.type?.summary,
                options: argTypes[key]?.control?.options,
                default: argTypes[key]?.table?.defaultValue?.summary?.toString(),
                required: argTypes[key]?.type?.required?.toString(),
            })
        }
    });

    return (
        <DataTable value={rows} >
            <Column field="name" header="Name" />
            <Column field="type" header="Type" />
            <Column field="description" header="Description" />
            <Column field="default" header="Default" />
            <Column field="required" header="Required" />
        </DataTable>
    )
}