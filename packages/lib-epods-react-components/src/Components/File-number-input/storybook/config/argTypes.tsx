import React from 'react';

export const argTypes = {
	headerList: {
		description: 'Render the header of the list',
		defaultValue: "Recently opened",
		name: (
			<>
				<h5 className="m-0 mb-xs">headerList</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'ReactNode',
			},
			defaultValue: {
				summary: "Recently opened",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'ReactNode',
		},
	},
	inputPlaceholder: {
		description: 'Input placeholder text',
		defaultValue: "Enter number",
		name: (
			<>
				<h5 className="m-0 mb-xs">inputPlaceholder</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "Enter number",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',
		},
	},
	size: {
		description: 'Defines the size of the component',
		defaultValue: undefined,
		name: (
			<>
				<h5 className="m-0 mb-xs">size</h5>
			</>
		),
		table: {
			category: 'Layout',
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
			options: ['mini', 'compact', 'default'],
		},
	},
	dossiers: {
		description: 'List of items',
		defaultValue: "['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899']",
		name: (
			<>
				<h5 className="m-0 mb-xs">dossiers</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string[]',
			},
			defaultValue: {
				summary: "['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899']",
			},
		},
		type: {
			required: true,
		},
		control: {
			type: 'string[]',
		},
	},
	popoverMountNode: {
		description: 'DOM node for rendering popover',
		defaultValue: "",
		name: (
			<>
				<h5 className="m-0 mb-xs">popoverMountNode</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'ReactNode',
			},
			defaultValue: {
				summary: "<span ref={ref}></span>",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'ReactNode',
		},
	},
	listPlacement: {
		description: 'Placement of list',
		defaultValue: "bottomLeft",
		name: (
			<>
				<h5 className="m-0 mb-xs">listPlacement</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'PLACEMENT',
			},
			defaultValue: {
				summary: "bottomLeft",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'PLACEMENT',	
		},
	},
	buttonOverrides: {
		description: 'Overrides of the action button (see baseweb docs)',
		defaultValue: "{}",
		name: (
			<>
				<h5 className="m-0 mb-xs">buttonOverrides</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'Object',
			},
			defaultValue: {
				summary: "Object",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'Object',	
		},
	},
	popoverProps: {
		description: 'Props for popover list',
		defaultValue: "{}",
		name: (
			<>
				<h5 className="m-0 mb-xs">popoverProps</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'Object',
			},
			defaultValue: {
				summary: "Object",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'Object',	
		},
	},
	buttonProps: {
		description: 'Props for popover list',
		defaultValue: "{}",
		name: (
			<>
				<h5 className="m-0 mb-xs">buttonProps</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'Object',
			},
			defaultValue: {
				summary: "Object",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'Object',	
		},
	},
	ignoreBoundary: {
		description: 'Ignore the boundaries of the popover',
		defaultValue: "false",
		name: (
			<>
				<h5 className="m-0 mb-xs">ignoreBoundary</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'false',
			},
			defaultValue: {
				summary: "false",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'false',	
		},
	},
	arialLabel: {
		description: 'Aria label for input',
		defaultValue: "Enter number",
		name: (
			<>
				<h5 className="m-0 mb-xs">arialLabel</h5>
			</>
		),
		table: {
			category: 'a11y',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "Enter number",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',	
		},
	},
	actionButtonTooltip: {
		description: 'Tooltip for action button',
		defaultValue: "Open",
		name: (
			<>
				<h5 className="m-0 mb-xs">actionButtonTooltip</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "Open",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',	
		},
	},
	buttonClassName: {
		description: 'Classname applied on action button',
		defaultValue: "string",
		name: (
			<>
				<h5 className="m-0 mb-xs">buttonClassName</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'ReactNode',
			},
			defaultValue: {
				summary: "",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'ReactNode',
		},
	},
	errorMessage: {
		description: 'Error message displayed when loading fails',
		defaultValue: "",
		name: (
			<>
				<h5 className="m-0 mb-xs">errorMessage</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',	
		},
	},
	maxListHeight: {
		description: 'Height of the list items',
		defaultValue: "400px",
		name: (
			<>
				<h5 className="m-0 mb-xs">maxListHeight</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "400px",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',	
		},
	},
	autofocus: {
		description: 'Height of the list items',
		defaultValue: "400px",
		name: (
			<>
				<h5 className="m-0 mb-xs">autofocus</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "400px",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',	
		},
	},
	defaultValue: {
		description: 'Default value for component',
		defaultValue: "",
		name: (
			<>
				<h5 className="m-0 mb-xs">defaultValue</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: "",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'string',	
		},
	},
	isErrorRightAligned: {
		description: 'Error is aligned on the right',
		defaultValue: "",
		name: (
			<>
				<h5 className="m-0 mb-xs">isErrorRightAligned</h5>
			</>
		),
		table: {
			category: 'Layout',
			disable: false,
			type: {
				summary: 'boolean',
			},
			defaultValue: {
				summary: "false",
			},
		},
		type: {
			required: false,
		},
		control: {
			type: 'boolean',	
		},
	},
	onClickOutside: {
        description: 'Event called when user clicks outside of the component',
        table: {
            category: 'Events',
            type: {
                summary: '() => any) | undefined',
            },
        }
    },
	onListOpen: {
        description: 'Event called when list is open',
        table: {
            category: 'Events',
            type: {
                summary: '() => any) | undefined',
            },
        }
    },
	onListClose: {
        description: 'Event called when list is close',
        table: {
            category: 'Events',
            type: {
                summary: '() => any) | undefined',
            },
        }
    },
	onItemSelect: {
        description: 'Event called when item list is selected',
        table: {
            category: 'Events',
            type: {
                summary: '(item) => any) | undefined',
            },
        }
    },
	onInputSelect: {
        description: 'Event called when enter is pressed (focus is on onput)',
        table: {
            category: 'Events',
            type: {
                summary: '(item) => any) | undefined',
            },
        }
    },
	onButtonClick: {
        description: 'Event called when user clicks on arrow button',
        table: {
            category: 'Events',
            type: {
                summary: '(item) => any) | undefined',
            },
        }
    },
};
