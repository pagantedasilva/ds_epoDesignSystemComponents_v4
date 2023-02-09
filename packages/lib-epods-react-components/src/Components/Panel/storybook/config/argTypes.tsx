import React from "react";
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from "../../../../Utilities/types/SharedProps";

export const argTypes = {
    headerEllipsis: {
        description: 'Cuts the header text and adds "..." at the end',
        table: {
            category: 'Theme',
            disable: false
        },
        type: 'boolean',
        defaultValue: false,
    },
    title: {
        description: 'Title on the header',
        table: {
            category: 'Content'
        },
        defaultValue: 'Panel header '
    },
    hideSeparator: {
        description: 'Hides the horizontal separator of the header',
        table: {
            category: 'Theme',
            disable: false
        },
        type: 'boolean',
        defaultValue: false,
    },
    hideBorder: {
        description: 'Hides the border of the panel',
        table: {
            category: 'Theme',
            disable: false
        },
        type: 'boolean',
        defaultValue: false,
    },
    hideBorderTop: {
        description: 'Hides the top border of the panel',
        table: {
            category: 'Theme',
            disable: false
        },
        type: 'boolean',
        defaultValue: false,
    },
    hideBorderBottom: {
        description: 'Hides the bottom border of the panel',
        table: {
            category: 'Theme',
            disable: false
        },
        type: 'boolean',
        defaultValue: false,
    },
    hideShadow: {
        description: 'Hides the shadow of the panel',
        table: {
            category: 'Theme',
            disable: false
        },
        type: 'boolean',
        defaultValue: false,
    },
    rounded: {
        description: 'Defines the variant of the component',
        defaultValue: 'rounded',
        name: <>
            <h5 className="m-0 mb-xs">rounded</h5>
            <div>
                <span className="table-tag tag-danger">v2.0</span>
                <span className="table-tag tag-success">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                // summary: "String",
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'rounded',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: [
                'rounded',
                'rounded-sm',
                'rounded-lg',
                'rounded-0',
                'rounded-last',
                'rounded-sm-last',
                'rounded-lg-last',
                'rounded-first',
                'rounded-sm-first',
                'rounded-lg-first'
            ]
        }
    },
    theme: {
        description: 'Defines the variant of the component',
        defaultValue: 'default',
        name: <>
            <h5 className="m-0 mb-xs">theme</h5>
            <div>
                <span className="table-tag tag-danger">v2.0</span>
                <span className="table-tag tag-success">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                //summary: "String",
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'default',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['default', 'neutral', 'positive', 'negative', 'info', 'warning', 'phantom']
        }
    },
    size: {
        description: 'Defines the size of the component',
        defaultValue: 'default',
        name: <>
            <h5 className="m-0 mb-xs">size</h5>
            <div>
                <span className="table-tag tag-danger">v2.0</span>
                <span className="table-tag tag-success">v3.0</span>
            </div>
        </>,
        table: {
            category: 'Theme',
            disable: false,
            type: {
                // summary: "String",
                //detail: 'something really really long',
            },
            defaultValue: {
                summary: 'default',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['mini', 'compact', 'default', 'large']
        }
    },
    headerBackground: {
        description: 'Defines the variant of the component',
        defaultValue: 'transparent',
        name: <>
            <h5 className="m-0 mb-xs">headerBackground</h5>
            <div>
                <span className="table-tag tag-danger">v2.0</span>
                <span className="table-tag tag-success">v3.0</span>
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
                summary: 'transparent',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'text',
        }
    },
    contentBackground: {
        description: 'Defines the variant of the component',
        defaultValue: 'transparent',
        name: <>
            <h5 className="m-0 mb-xs">contentBackground</h5>
            <div>
                <span className="table-tag tag-danger">v2.0</span>
                <span className="table-tag tag-success">v3.0</span>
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
                summary: 'transparent',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'text',
        }
    },
    chevronPlacement: {
        description: 'Defines the variant of the component',
        defaultValue: 'left',
        name: <>
            <h5 className="m-0 mb-xs">chevronPlacement</h5>
            <div>
                <span className="table-tag tag-danger">v2.0</span>
                <span className="table-tag tag-success">v3.0</span>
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
                summary: 'left',
                //detail: 'Something'
            }
        },
        type: {
            required: false,
        },
        control: {
            type: 'select',
            options: ['left', 'right']
        }
    },
    children: {
        description: 'Content on the panel',
        table: {
            category: 'Content',
            type: {
                summary: "ReactNode",
            },
        },
    },
    //action: { table: {  category: 'Theme' } },
    //onAction: { table: {  category: 'Theme' } },
    onChange: { table: { disable: true } },
    onClick: { table: { disable: true } },
    onKeyDown: { table: { disable: true } },
    disabled: { table: { disable: true } },
    expanded: { table: { disable: true } },
    accordionList: { table: { disable: true } },
    renderPanelContent: { table: { disable: true } },
    renderAll: { table: { disable: true } },
    'header-props': { table: { disable: true } },
    text: { table: { disable: true } },
    link: { table: { disable: true } },
    externalLink: { table: { disable: true } },
    layout: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
    story: { table: { disable: true }, hide: true },
}