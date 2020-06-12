export const TooltipMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = () => {
			this.hasAttribute('icon-before')
				? (this.componentProperties.iconBefore = this.getAttribute('icon-before'))
				: null;
			this.hasAttribute('icon-after')
				? (this.componentProperties.iconAfter = this.getAttribute('icon-after'))
				: null;
		};

		//content
		get content() {
			return this.componentProperties.content;
		}

		set content(newValue) {
			this.componentProperties.content = newValue;
			this.renderComponent();
		}

		//position
		get position() {
			return this.componentProperties.position;
		}

		set position(newValue) {
			this.componentProperties.position = newValue;
			this.renderComponent();
		}

		//iconAfter
		get iconAfter() {
			return this.componentProperties.iconAfter;
		}

		set iconAfter(newValue) {
			this.componentProperties.iconAfter = newValue;
			this.renderComponent();
		}
		//iconBefore
		get iconBefore() {
			return this.componentProperties.iconBefore;
		}

		set iconBefore(newValue) {
			this.componentProperties.iconBefore = newValue;
			this.renderComponent();
		}
	};
