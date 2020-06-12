// eslint-disable-next-line @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-explicit-any
export const DossierInputMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('loading') ? (this.componentProperties.loading = true) : null;
			this.hasAttribute('options') ? (this.componentProperties.test = this.getAttribute('options')) : [];
		};

		//icon
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get options() {
			return this.componentProperties.options;
		}

		set options(newValue) {
			this.componentProperties.options = newValue;
			this.renderComponent();
		}

		//icon
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get loading() {
			return this.componentProperties.loading;
		}

		set loading(newValue) {
			this.componentProperties.loading = newValue;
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

		//onChange
		get onInputChange(): void {
			return this.componentProperties.onInputChange;
		}

		set onInputChange(newValue) {
			this.componentProperties.onInputChange = newValue;

			this.renderComponent();
		}
	};
