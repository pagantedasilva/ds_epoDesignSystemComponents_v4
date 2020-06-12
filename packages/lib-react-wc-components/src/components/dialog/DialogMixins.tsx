export const DialogMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			return undefined;
		};

		//header
		get header(): void {
			return this.componentProperties.header;
		}

		set header(newValue) {
			this.componentProperties.header = newValue;
			this.renderComponent();
		}

		//icon
		get icon(): void {
			return this.componentProperties.icon;
		}

		set icon(newValue) {
			this.componentProperties.icon = newValue;
			this.renderComponent();
		}

		//isOpen
		get isOpen(): void {
			return this.componentProperties.isOpen;
		}

		set isOpen(newValue) {
			this.componentProperties.isOpen = newValue;
			this.renderComponent();
		}

		//onClose
		get onClose(): void {
			return this.componentProperties.onClose;
		}

		set onClose(newValue) {
			this.componentProperties.onClose = newValue;
			this.renderComponent();
		}

		//cancelButton
		get cancelButton(): void {
			return this.componentProperties.cancelButton;
		}

		set cancelButton(newValue) {
			this.componentProperties.cancelButton = newValue;
			this.renderComponent();
		}

		//primaryButton
		get primaryButton(): void {
			return this.componentProperties.primaryButton;
		}

		set primaryButton(newValue) {
			this.componentProperties.primaryButton = newValue;
			this.renderComponent();
		}
	};
