export const InputMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('positive') ? (this.componentProperties.positive = true) : null;
			this.hasAttribute('error') ? (this.componentProperties.error = true) : null;
			this.hasAttribute('disabled') ? (this.componentProperties.disabled = true) : null;
			this.hasAttribute('required') ? (this.componentProperties.required = true) : null;
			this.hasAttribute('clearable') ? (this.componentProperties.clearable = true) : null;
			this.hasAttribute('icon-before')
				? (this.componentProperties.iconBefore = this.getAttribute('icon-before'))
				: null;
			this.hasAttribute('icon-after')
				? (this.componentProperties.iconAfter = this.getAttribute('icon-after'))
				: null;
			this.hasAttribute('error-message')
				? (this.componentProperties.errorMessage = this.getAttribute('error-message'))
				: null;

			this.hasAttribute('value')
				? (this.componentProperties.value = this.getAttribute('value'))
				: (this.componentProperties.value = '');
		};
		//label
		get label(): void {
			return this.componentProperties.label;
		}

		set label(newValue) {
			this.componentProperties.label = newValue;
			this.renderComponent();
		}
		//caption
		get caption(): void {
			return this.componentProperties.caption;
		}

		set caption(newValue) {
			this.componentProperties.caption = newValue;
			this.renderComponent();
		}
		//value
		get value(): void {
			return this.componentProperties.value;
		}

		set value(newValue) {
			this.componentProperties.value = newValue;
			this.renderComponent();
		}
		//size
		get size(): void {
			return this.componentProperties.size;
		}

		set size(newValue) {
			this.componentProperties.size = newValue;
			this.renderComponent();
		}
		//errorMessage
		get errorMessage(): void {
			return this.componentProperties.errorMessage;
		}

		set errorMessage(newValue) {
			this.componentProperties.errorMessage = newValue;
			this.renderComponent();
		}
		//error
		get error(): void {
			return this.componentProperties.error;
		}

		set error(newValue) {
			this.componentProperties.error = newValue;
			this.renderComponent();
		}
		//positive
		get positive(): void {
			return this.componentProperties.positive;
		}

		set positive(newValue) {
			this.componentProperties.positive = newValue;
			this.renderComponent();
		}
		//disabled
		get disabled(): void {
			return this.componentProperties.disabled;
		}

		set disabled(newValue) {
			this.componentProperties.disabled = newValue;
			this.renderComponent();
		}
		//iconBefore
		get iconBefore(): void {
			return this.componentProperties.iconBefore;
		}

		set iconBefore(newValue) {
			this.componentProperties.iconBefore = newValue;
			this.renderComponent();
		}
		//required
		get required(): void {
			return this.componentProperties.required;
		}

		set required(newValue) {
			this.componentProperties.required = newValue;
			this.renderComponent();
		}
		//clearable
		get clearable(): void {
			return this.componentProperties.clearable;
		}

		set clearable(newValue) {
			this.componentProperties.clearable = newValue;
			this.renderComponent();
		}
		//type
		get type(): void {
			return this.componentProperties.type;
		}

		set type(newValue) {
			this.componentProperties.type = newValue;
			this.renderComponent();
		}
		//name
		get name(): void {
			return this.componentProperties.name;
		}

		set name(newValue) {
			this.componentProperties.name = newValue;
			this.renderComponent();
		}
		//iconAfter
		get iconAfter(): void {
			return this.componentProperties.iconAfter;
		}

		set iconAfter(newValue) {
			this.componentProperties.iconAfter = newValue;
			this.renderComponent();
		}
		//placeholder
		get placeholder(): void {
			return this.componentProperties.placeholder;
		}

		set placeholder(newValue) {
			this.componentProperties.placeholder = newValue;
			this.renderComponent();
		}
		//tooltip
		get tooltip(): void {
			return this.componentProperties.tooltip;
		}

		set tooltip(newValue) {
			this.componentProperties.tooltip = newValue;
			this.renderComponent();
		}
		//onChange
		get onChange(): void {
			return this.componentProperties.onChange;
		}

		set onChange(newValue) {
			this.componentProperties.onChange = newValue;
			this.renderComponent();
		}
	};
