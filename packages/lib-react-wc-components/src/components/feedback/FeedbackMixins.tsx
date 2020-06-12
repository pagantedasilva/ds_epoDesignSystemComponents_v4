// eslint-disable-next-line @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-explicit-any
export const FeedbackMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			//   this.hasAttribute("number-red")
			//   ? (this.componentProperties.numberRed = true)
			//   : null;
			this.hasAttribute('autohide') ? (this.componentProperties.autohide = true) : null;
		};

		//theme
		get theme(): void {
			return this.componentProperties.theme;
		}

		set theme(newValue) {
			this.componentProperties.theme = newValue;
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

		//position
		get position(): void {
			return this.componentProperties.position;
		}

		set position(newValue) {
			this.componentProperties.position = newValue;
			this.renderComponent();
		}

		//duration
		get duration(): void {
			return this.componentProperties.duration;
		}

		set duration(newValue) {
			this.componentProperties.duration = newValue;
			this.renderComponent();
		}

		//autohide
		get autohide(): void {
			return this.componentProperties.autohide;
		}

		set autohide(newValue) {
			this.componentProperties.autohide = newValue;
			this.renderComponent();
		}

		//onClose
		// get onClose(): void {
		// 	return this.componentProperties.onClose;
		// }

		// set onClose(newValue) {
		// 	this.componentProperties.onClose = newValue;
		// 	this.renderComponent();
		// }

		//onBlur
		// get onBlur(): void {
		// 	return this.componentProperties.onBlur;
		// }

		// set onBlur(newValue) {
		// 	this.componentProperties.onBlur = newValue;
		// 	this.renderComponent();
		// }

		//onFocus
		// get onFocus(): void {
		// 	return this.componentProperties.onFocus;
		// }

		// set onFocus(newValue) {
		// 	this.componentProperties.onFocus = newValue;
		// 	this.renderComponent();
		// }

		//onMouseEnter
		// get onMouseEnter(): void {
		// 	return this.componentProperties.onMouseEnter;
		// }

		// set onMouseEnter(newValue) {
		// 	this.componentProperties.onMouseEnter = newValue;
		// 	this.renderComponent();
		// }

		//onMouseLeave
		// get onMouseLeave(): void {
		// 	return this.componentProperties.onMouseLeave;
		// }

		// set onMouseLeave(newValue) {
		// 	this.componentProperties.onMouseLeave = newValue;
		// 	this.renderComponent();
		// }

		//name
		get name(): void {
			return this.componentProperties.name;
		}

		set name(newValue) {
			this.componentProperties.name = newValue;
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

		//link
		get link(): void {
			return this.componentProperties.link;
		}

		set link(newValue) {
			this.componentProperties.link = newValue;
			this.renderComponent();
		}
	};
