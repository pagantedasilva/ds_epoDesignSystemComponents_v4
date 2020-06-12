export const ProgressStepsMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('current')
				? (this.componentProperties.current = parseInt(this.getAttribute('current')))
				: null;
			this.hasAttribute('next-button') ? (this.componentProperties.nextButton = true) : null;
			this.hasAttribute('previous-button') ? (this.componentProperties.previousButton = true) : null;
			this.hasAttribute('numbered') ? (this.componentProperties.numbered = true) : null;
		};

		//current
		get current(): void {
			return this.componentProperties.current;
		}

		set current(newValue) {
			this.componentProperties.current = newValue;
			this.renderComponent();
		}

		//items
		get items(): void {
			return this.componentProperties.items;
		}

		set items(newValue) {
			this.componentProperties.items = newValue;
			this.renderComponent();
		}

		//numbered
		get numbered(): void {
			return this.componentProperties.numbered;
		}

		set numbered(newValue) {
			this.componentProperties.numbered = newValue;
			this.renderComponent();
		}

		//previousButton
		get previousButton(): void {
			return this.componentProperties.previousButton;
		}

		set previousButton(newValue) {
			this.componentProperties.previousButton = newValue;
			this.renderComponent();
		}

		//nextButton
		get nextButton(): void {
			return this.componentProperties.nextButton;
		}

		set nextButton(newValue) {
			this.componentProperties.nextButton = newValue;
			this.renderComponent();
		}
		//onFinishButton
		get onFinishButton(): void {
			return this.componentProperties.onFinishButton;
		}

		set onFinishButton(newValue) {
			this.componentProperties.onFinishButton = newValue;
			this.renderComponent();
		}
	};

export const StepMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			return undefined;
		};

		//title
		get title(): void {
			return this.componentProperties.title;
		}

		set title(newValue) {
			this.componentProperties.title = newValue;
			this.renderComponent();
		}
	};

export const NumberedStepsMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			return undefined;
		};

		//title
		get title(): void {
			return this.componentProperties.title;
		}

		set title(newValue) {
			this.componentProperties.title = newValue;
			this.renderComponent();
		}
	};
