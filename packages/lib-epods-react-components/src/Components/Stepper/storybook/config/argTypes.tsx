import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    story: { table: { disable: true } },
    id: { table: { disable: true } },
    activeIndex: { table: { disable: true } },
    model: { table: { disable: true } },
    readOnly: {
        description: 'Whether the items are clickable or not',
        table: { category: 'Content' }, defaultValue: false
    },
    icon: {
        description: 'Defines the icon on icon variants',
        table: { category: 'Content' }, control: { type: 'text' }, defaultValue: "'mode_edit'"
    },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    onSelect: { table: { disable: true } },
    testId: { table: { disable: true } },
    variant: {
        description: 'Defines the variant of the component',
        table: { category: 'Content' }, defaultValue: 'dot'
    },
    ref: { table: { disable: true } },
}