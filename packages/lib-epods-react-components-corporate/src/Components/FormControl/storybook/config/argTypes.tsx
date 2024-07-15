export const argTypes = {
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
	disabled: {
		description: 'Renders the input in a disabled mode',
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
	positive: {
		description: 'Renders component in positive state',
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
	/* autofill: {
		description: 'Renders component in autofill state',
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
	}, */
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
	label: {
		description: 'Text displayed above the input',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'String',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		defaultValue: 'Form control label',
		control: { type: 'text' },
	},
	caption: {
		description: 'Text displayed below the input',
		table: {
			category: 'Theme and layout',
			type: {
				summary: 'String',
			},
			defaultValue: {
				summary: 'undefined',
			},
		},
		defaultValue: 'Optional helper',
		control: { type: 'text' },
	},
	// why do they keep showing if not disabled?
	isCaptionOverlay: { table: { disable: true } },
	overlayCaptionMaxWidth: { table: { disable: true } },
	overlayCaptionMinWidth: { table: { disable: true } },
	size: { table: { disable: true } },
	// ----------------------------------------
	inputRef: {
		description: '',
		table: { disable: true },
	},
	'aria-errormessage': {
		description: '',
		table: { disable: true },
	},
	'aria-describedby': {
		description: '',
		table: { disable: true },
	},
	'aria-label': {
		description: '',
		table: { disable: true },
	},
	'aria-labelledby': {
		description: '',
		table: { disable: true },
	},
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
	'label-props': { table: { disable: true } },
	'caption-props': { table: { disable: true } },
	story: { table: { disable: true }, hide: true },
};
