export const ToggleMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('literal-type')
				? (this.componentProperties.literalType = this.getAttribute('literal-type'))
				: null;
			this.hasAttribute('disabled') ? (this.componentProperties.disabled = true) : null;
			this.hasAttribute('checked') ? (this.componentProperties.checked = true) : null;
		};

		//disabled
		get disabled(): void {
			return this.componentProperties.disabled;
		}

		set disabled(newValue) {
			this.componentProperties.disabled = newValue;
			this.renderComponent();
		}
		//checked
		get checked(): void {
			return this.componentProperties.checked;
		}

		set checked(newValue) {
			this.componentProperties.checked = newValue;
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

		//literalType
		get literalType(): void {
			return this.componentProperties.literalType;
		}

		set literalType(newValue) {
			this.componentProperties.literalType = newValue;

			this.renderComponent();
		}
	};
