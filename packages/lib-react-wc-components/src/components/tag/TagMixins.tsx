export const TagMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('number-red') ? (this.componentProperties.numberRed = true) : null;
			this.hasAttribute('number-green') ? (this.componentProperties.numberGreen = true) : null;
			this.hasAttribute('closeable')
				? (this.componentProperties.closeable = true)
				: (this.componentProperties.closeable = false);
		};

		//tooltip
		get tooltip(): void {
			return this.componentProperties.tooltip;
		}

		set tooltip(newValue) {
			this.componentProperties.tooltip = newValue;
			this.renderComponent();
		}

		//kind
		get kind(): void {
			return this.componentProperties.kind;
		}

		set kind(newValue) {
			this.componentProperties.kind = newValue;
			this.renderComponent();
		}
		//type
		get type(): void {
			return this.componentProperties.type;
		}

		set type(newValue) {
			this.componentProperties.type = newValue;
			this.renderComponent();
		}

		//closeable
		get closeable(): void {
			return this.componentProperties.closeable;
		}

		set closeable(newValue) {
			this.componentProperties.closeable = newValue;
			this.renderComponent();
		}
		//numberRed
		get numberRed(): void {
			return this.componentProperties.numberRed;
		}

		set numberRed(newValue) {
			this.componentProperties.numberRed = newValue;
			this.renderComponent();
		}

		//numberGreen
		get numberGreen(): void {
			return this.componentProperties.numberGreen;
		}

		set numberGreen(newValue) {
			this.componentProperties.numberGreen = newValue;
			this.renderComponent();
		}

		//onClick
		get onClick(): void {
			return this.componentProperties.onClick;
		}

		set onClick(newValue) {
			this.componentProperties.onClick = newValue;
			this.renderComponent();
		}
		//onActionClick
		get onActionClick(): void {
			return this.componentProperties.onActionClick;
		}

		set onActionClick(newValue) {
			this.componentProperties.onActionClick = newValue;
			this.renderComponent();
		}

		//text
		get text(): void {
			return this.componentProperties.text;
		}

		set text(newValue) {
			this.componentProperties.text = newValue;
			this.renderComponent();
		}
	};
