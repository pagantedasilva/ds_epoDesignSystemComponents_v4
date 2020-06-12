export const BreadcrumbsMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			return undefined;
		};

		//items
		get items(): void {
			return this.componentProperties.items;
		}

		set items(newValue) {
			this.componentProperties.items = newValue;
			this.renderComponent();
		}
	};
