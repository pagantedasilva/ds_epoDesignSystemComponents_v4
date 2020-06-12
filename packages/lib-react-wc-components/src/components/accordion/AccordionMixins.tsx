export const AccordionMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('multiple') ? (this.componentProperties.multiple = true) : null;

			this.hasAttribute('expanded') ? (this.componentProperties.expanded = true) : null;

			this.hasAttribute('cover') ? (this.componentProperties.cover = true) : null;
		};

		//title
		get title(): void {
			return this.componentProperties.title;
		}

		set title(newValue) {
			this.componentProperties.title = newValue;
			this.renderComponent();
		}

		//multiple
		get multiple(): void {
			return this.componentProperties.multiple;
		}

		set multiple(newValue) {
			this.componentProperties.multiple = newValue;
			this.renderComponent();
		}

		//expanded
		get expanded(): void {
			return this.componentProperties.expanded;
		}

		set expanded(newValue) {
			this.componentProperties.expanded = newValue;
			this.renderComponent();
		}

		//cover
		get cover(): void {
			return this.componentProperties.cover;
		}

		set cover(newValue) {
			this.componentProperties.cover = newValue;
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
	};
