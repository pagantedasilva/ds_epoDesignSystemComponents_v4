// eslint-disable-next-line @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-explicit-any
export const ButtonMixin = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('is-loading') ? (this.componentProperties.isLoading = true) : null;
			this.hasAttribute('disabled') ? (this.componentProperties.disabled = true) : null;
			this.hasAttribute('no-margin') ? (this.componentProperties.noMargin = true) : null;
			this.hasAttribute('no-padding') ? (this.componentProperties.noPadding = true) : null;
			this.hasAttribute('is-selected') ? (this.componentProperties.isSelected = true) : null;
			this.hasAttribute('icon-before')
				? (this.componentProperties.iconBefore = this.getAttribute('icon-before'))
				: null;
			this.hasAttribute('icon-after')
				? (this.componentProperties.iconAfter = this.getAttribute('icon-after'))
				: null;
			this.hasAttribute('text') ? (this.componentProperties.test = this.getAttribute('text')) : null;
		};

		//tooltip
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get tooltip() {
			return this.componentProperties.tooltip;
		}

		set tooltip(newValue) {
			this.componentProperties.tooltip = newValue;
			this.renderComponent();
		}
		//isLoading
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get isLoading() {
			return this.componentProperties.isLoading;
		}

		set isLoading(newValue) {
			this.componentProperties.isLoading = newValue;
			this.renderComponent();
		}
		//isSelected
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get isSelected() {
			return this.componentProperties.isSelected;
		}

		set isSelected(newValue) {
			this.componentProperties.isSelected = newValue;
			this.renderComponent();
		}

		//theme
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get theme() {
			return this.componentProperties.theme;
		}

		set theme(newValue) {
			this.componentProperties.theme = newValue;
			this.renderComponent();
		}

		//disabled
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get disabled() {
			return this.componentProperties.disabled;
		}

		set disabled(newValue) {
			this.componentProperties.disabled = newValue;
			this.renderComponent();
		}

		//noMargin
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get noMargin() {
			return this.componentProperties.noMargin;
		}

		set noMargin(newValue) {
			this.componentProperties.noMargin = newValue;
			this.renderComponent();
		}

		//noPadding
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get noPadding() {
			return this.componentProperties.noPadding;
		}

		set noPadding(newValue) {
			this.componentProperties.noPadding = newValue;
			this.renderComponent();
		}

		//onClick
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get onClick() {
			return this.componentProperties.onClick;
		}

		set onClick(newValue) {
			this.componentProperties.onClick = newValue;

			this.renderComponent();
		}

		//iconBefore
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get iconBefore() {
			return this.componentProperties.iconBefore;
		}

		set iconBefore(newValue) {
			this.componentProperties.iconBefore = newValue;
			this.renderComponent();
		}

		//iconAfter
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get iconAfter() {
			return this.componentProperties.iconAfter;
		}

		set iconAfter(newValue) {
			this.componentProperties.iconAfter = newValue;
			this.renderComponent();
		}

		//text
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get text() {
			return this.componentProperties.text;
		}

		set text(newValue) {
			this.componentProperties.text = newValue;
			this.renderComponent();
		}
	};
