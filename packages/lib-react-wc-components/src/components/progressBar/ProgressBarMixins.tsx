export const ProgressBarMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.componentProperties.value = 0;
			this.hasAttribute('show-label') ? (this.componentProperties.showLabel = true) : null;
			this.hasAttribute('bar-type') ? (this.componentProperties.barType = this.getAttribute('bar-type')) : null;
			this.hasAttribute('max') ? (this.componentProperties.max = parseInt(this.getAttribute('bar-type'))) : null;
		};

		//value
		get value(): void {
			return this.componentProperties.value;
		}

		set value(newValue) {
			this.componentProperties.value = newValue;
			this.renderComponent();
		}

		//max
		get max(): void {
			return this.componentProperties.max;
		}

		set max(newValue) {
			this.componentProperties.max = newValue;
			this.renderComponent();
		}
		//showLabel
		get showLabel(): void {
			return this.componentProperties.showLabel;
		}

		set showLabel(newValue) {
			this.componentProperties.showLabel = newValue;
			this.renderComponent();
		}
		//getProgressLabel
		get getProgressLabel(): void {
			return this.componentProperties.getProgressLabel;
		}

		set getProgressLabel(newValue) {
			this.componentProperties.getProgressLabel = newValue;
			this.renderComponent();
		}
		//barType
		get barType(): void {
			return this.componentProperties.barType;
		}

		set barType(newValue) {
			this.componentProperties.barType = newValue;
			this.renderComponent();
		}
	};
