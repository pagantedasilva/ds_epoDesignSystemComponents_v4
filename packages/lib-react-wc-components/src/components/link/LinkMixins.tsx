export const LinkMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('icon-before')
				? (this.componentProperties.iconBefore = this.getAttribute('icon-before'))
				: null;
			this.hasAttribute('icon-after')
				? (this.componentProperties.iconAfter = this.getAttribute('icon-after'))
				: null;
		};

		//tooltip
		get tooltip(): void {
			return this.componentProperties.tooltip;
		}

		set tooltip(newValue) {
			this.componentProperties.tooltip = newValue;
			this.renderComponent();
		}
		//onCLick
		get onCLick(): void {
			return this.componentProperties.onCLick;
		}

		set onCLick(newValue) {
			this.componentProperties.onCLick = newValue;
			this.renderComponent();
		}
		//iconBefore
		get iconBefore(): void {
			return this.componentProperties.iconBefore;
		}

		set iconBefore(newValue) {
			this.componentProperties.iconBefore = newValue;
			this.renderComponent();
		}
		//iconAfter
		get iconAfter(): void {
			return this.componentProperties.iconAfter;
		}

		set iconAfter(newValue) {
			this.componentProperties.iconAfter = newValue;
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
		//url
		get url(): void {
			return this.componentProperties.url;
		}

		set url(newValue) {
			this.componentProperties.url = newValue;
			this.renderComponent();
		}
	};
