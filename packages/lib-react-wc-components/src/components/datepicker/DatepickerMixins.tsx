export const DatepickerMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('disabled') ? (this.componentProperties.disabled = true) : null;
			this.hasAttribute('range') ? (this.componentProperties.range = true) : null;
			this.hasAttribute('positive') ? (this.componentProperties.positive = true) : null;
			this.hasAttribute('error') ? (this.componentProperties.error = true) : null;
			this.hasAttribute('time-select-end') ? (this.componentProperties.timeSelectEnd = true) : null;
			this.hasAttribute('time-select-start') ? (this.componentProperties.timeSelectStart = true) : null;
			this.hasAttribute('required') ? (this.componentProperties.required = true) : null;
		};

		//disabled
		get disabled(): void {
			return this.componentProperties.disabled;
		}

		set disabled(newValue) {
			this.componentProperties.disabled = newValue;
			this.renderComponent();
		}
		//range
		get range(): void {
			return this.componentProperties.range;
		}

		set range(newValue) {
			this.componentProperties.range = newValue;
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
		//error
		get error(): void {
			return this.componentProperties.error;
		}

		set error(newValue) {
			this.componentProperties.error = newValue;
			this.renderComponent();
		}
		//timeSelectEnd
		get timeSelectEnd(): void {
			return this.componentProperties.timeSelectEnd;
		}

		set timeSelectEnd(newValue) {
			this.componentProperties.timeSelectEnd = newValue;
			this.renderComponent();
		}
		//timeSelectStart
		get timeSelectStart(): void {
			return this.componentProperties.timeSelectStart;
		}

		set timeSelectStart(newValue) {
			this.componentProperties.timeSelectStart = newValue;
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

		//value
		get value(): void {
			return this.componentProperties.value;
		}

		set value(newValue) {
			this.componentProperties.value = newValue;
			this.renderComponent();
		}
		//minDate
		get minDate(): void {
			return this.componentProperties.minDate;
		}

		set minDate(newValue) {
			this.componentProperties.minDate = newValue;
			this.renderComponent();
		}
		//maxDate
		get maxDate(): void {
			return this.componentProperties.maxDate;
		}

		set maxDate(newValue) {
			this.componentProperties.maxDate = newValue;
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
		//label
		get label(): void {
			return this.componentProperties.label;
		}

		set label(newValue) {
			this.componentProperties.label = newValue;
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
	};
