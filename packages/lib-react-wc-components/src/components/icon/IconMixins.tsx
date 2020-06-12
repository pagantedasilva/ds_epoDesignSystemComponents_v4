// eslint-disable-next-line @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-explicit-any
export const IconMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			return undefined;
		};

		//icon
		// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
		get icon() {
			return this.componentProperties.icon;
		}

		set icon(newValue) {
			this.componentProperties.icon = newValue;
			this.renderComponent();
		}
	};
