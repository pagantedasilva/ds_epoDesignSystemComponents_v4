export const DrawerMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('is-open') ? (this.componentProperties.isOpen = true) : null;
		};

		//size
		get size(): void {
			return this.componentProperties.size;
		}

		set size(newValue) {
			this.componentProperties.size = newValue;
			this.renderComponent();
		}

		//title
		get title(): void {
			return this.componentProperties.title;
		}

		set title(newValue) {
			this.componentProperties.title = newValue;
			this.renderComponent();
		}

		//position
		get position(): void {
			return this.componentProperties.position;
		}

		set position(newValue) {
			this.componentProperties.position = newValue;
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
	};
