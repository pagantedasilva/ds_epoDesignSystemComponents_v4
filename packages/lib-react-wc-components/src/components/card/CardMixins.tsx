export const CardMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('no-margin') ? (this.componentProperties.noMargin = true) : null;
			this.hasAttribute('full-height') ? (this.componentProperties.fullHeight = true) : null;
		};

		//title
		get title(): void {
			return this.componentProperties.title;
		}

		set title(newValue) {
			this.componentProperties.title = newValue;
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

		//action
		get action(): void {
			return this.componentProperties.action;
		}

		set action(newValue) {
			this.componentProperties.action = newValue;
			this.renderComponent();
		}

		//onAction
		get onAction(): void {
			return this.componentProperties.onAction;
		}

		set onAction(newValue) {
			this.componentProperties.onAction = newValue;
			this.renderComponent();
		}

		//noMargin
		get noMargin(): void {
			return this.componentProperties.noMargin;
		}

		set noMargin(newValue) {
			this.componentProperties.noMargin = newValue;
			this.renderComponent();
		}

		//fullHeight
		get fullHeight(): void {
			return this.componentProperties.fullHeight;
		}

		set fullHeight(newValue) {
			this.componentProperties.fullHeight = newValue;
			this.renderComponent();
		}

		//image
		get image(): void {
			return this.componentProperties.image;
		}

		set image(newValue) {
			this.componentProperties.image = newValue;
			this.renderComponent();
		}
	};
