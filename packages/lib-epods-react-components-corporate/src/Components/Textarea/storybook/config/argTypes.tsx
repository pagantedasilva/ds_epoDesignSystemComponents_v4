export const argTypes = {
	'aria-label': { table: { disable: true } },
	'aria-describedby': { table: { disable: true } },
	'aria-labelledby': { table: { disable: true } },
	placeholder: {
		description: 'Placeholder for the input',
		table: {
			category: 'Theme and layout',
		},
		defaultValue: 'Placeholder',
		control: { type: 'text' },
	},
	error: {
		description: 'Renders component in error state',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'Boolean',
			},
			defaultValue: {
				summary: false,
			},
		},
		defaultValue: false,
		control: { type: 'boolean' },
	},
	disabled: {
		description: 'Renders the list in a disabled mode',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'Boolean',
			},
			defaultValue: {
				summary: false,
			},
		},
		defaultValue: false,
		control: { type: 'boolean' },
	},
	resizable: {
		description: 'Allows resize the component',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'Boolean',
			},
			defaultValue: {
				summary: false,
			},
		},
		defaultValue: false,
	},
	autoFocus: {
		description: 'Sets focus when the component is rendered',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'Boolean',
			},
			defaultValue: {
				summary: false,
			},
		},
		defaultValue: false,
		control: { type: 'boolean' },
	},
	pattern: { table: { disable: true } },
	required: {
		description: 'Renders component in required state',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'Boolean',
			},
			defaultValue: {
				summary: false,
			},
		},
		defaultValue: false,
		control: { type: 'boolean' },
	},
	value: { table: { disable: true } },
	onBlur: {
		description: 'Calls an onBlur event',
		/* name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
		table: {
			category: 'Events',
			type: {
				summary: '(event) => void',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		type: {
			required: false,
		},
		control: {
			disable: true,
		},
	},
	onChange: {
		description: 'Calls an onChange event',
		/* name: <>
            <h5 className="m-0 mb-xs">onChange</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
		table: {
			category: 'Events',
			type: {
				summary: '(event) => void',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		type: {
			required: false,
		},
		control: {
			disable: true,
		},
	},
	onKeyDown: {
		description: 'Calls an onKeyDown event',
		/* name: <>
            <h5 className="m-0 mb-xs">onKeyDown</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
		table: {
			category: 'Events',
			type: {
				summary: '(event) => void',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		type: {
			required: false,
		},
		control: {
			disable: true,
		},
	},
	onKeyPress: {
		description: 'Calls an onKeyPress event',
		/* name: <>
            <h5 className="m-0 mb-xs">onKeyPress</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
		table: {
			category: 'Events',
			type: {
				summary: '(event) => void',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		type: {
			required: false,
		},
		control: {
			disable: true,
		},
	},
	onKeyUp: {
		description: 'Calls an onKeyUp event',
		/* name: <>
            <h5 className="m-0 mb-xs">onKeyUp</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
		table: {
			category: 'Events',
			type: {
				summary: '(event) => void',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		type: {
			required: false,
		},
		control: {
			disable: true,
		},
	},
	onFocus: {
		description: 'Calls an onFocus event',
		/* name: <>
            <h5 className="m-0 mb-xs">onFocus</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
		table: {
			category: 'Events',
			type: {
				summary: '(event) => void',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		type: {
			required: false,
		},
		control: {
			disable: true,
		},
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
	name: { table: { disable: true } },
	tabIndex: { table: { disable: true } },
	'input-props': { table: { disable: true } },
};
