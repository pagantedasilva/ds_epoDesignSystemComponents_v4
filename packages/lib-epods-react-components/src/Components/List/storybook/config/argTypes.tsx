import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    exampleItems: {
        description: '',
        table: { category: 'Non-properties' },
        control: {
            type: 'select',
            options: [
                'Basic list',
                'Disabled items',
                'Icons',
                'Some icons',
                'Checkboxes (works with multiselect property)',
                'Grouped',
                'Nested',
            ],
        },
        name: "Examples",
    },
    multiselect: {
        description: 'Works with checkboxes variant',
        table: { category: 'Control' }, control: { type: "boolean" }
    },
    disabled: {
        description: 'Renders the list in a disabled mode',
        table: { category: 'Control' }, control: { type: "boolean" }
    },
    hideFocusRing: {
        description: 'Hides the focus ring at list level',
        table: { category: 'Control' }, control: { type: "boolean" }
    },
    onItemSelect: {
        description: 'Calls an onItemSelect event',
        table: { category: 'Events' },
        control: { disable: true }
    },
    onClickOutside: {
        description: 'Calls an onClickOutside event',
        table: { category: 'Events' },
        control: { disable: true }
    },
    onCloseList: {
        description: 'Calls an onCloseList event',
        table: { category: 'Events' },
        control: { disable: true }
    },
    items: {
        description: 'The array of items on the menu',
        table: {
            category: 'Content',
            type: {
                summary: `{
                    id?: number | string;
                    label: React.ReactNode | string;
                    disabled?: boolean;
                    icon?: React.ReactNode | string | boolean;
                    checked?: boolean;
                    custom?: any; // forced to any
                    subList?: any;
                    subItemContent?: any;
                    subItemPosition?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
                    subListItemContent?: any;
                    subListItemPosition?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
                    onClick?: (e: any) => any;
                    selected?: boolean;
                    visited?: boolean;
                    size?: 'mini' | 'compact' | 'default' | 'large';
                    tooltip?: React.ReactNode | string;
                    isHighlighted?: boolean;
                }[]`
            }
        },
        control: { disable: true }
    },

	size: {
		description: 'Defines the size variant of the component',
		defaultValue: undefined,
		name: (
			<>
				<h5 className="m-0 mb-xs">size</h5>
				{/* <div>
					<span className="table-tag">v3.0</span>
				</div> */}
			</>
		),
		table: {
			category: 'Theme',
			disable: false,
			type: {
				summary: 'String',
			},
			defaultValue: {
				summary: 'default',
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'select',
			options: ['mini', 'compact', 'default', 'large'],
		},
	},
    renderAll: { table: { disable: true } },
    story: { table: { disable: true } },
    theme: { table: { disable: true } },
    styleListContainer: { table: { disable: true } },
}