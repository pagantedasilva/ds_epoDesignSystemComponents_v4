// eslint-disable-next-line @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-explicit-any
export const TableTreeMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.componentProperties.headers = { items: [], labels: [], sizes: [] };
		};
		//headers
		get headers(): void {
			return this.componentProperties.headers;
		}

		set headers(newValue) {
			this.componentProperties.headers = newValue;
			this.renderComponent();
		}

		//overflowX
		get overflowX(): void {
			return this.componentProperties.overflowX;
		}

		set overflowX(newValue) {
			this.componentProperties.overflowX = newValue;
			this.renderComponent();
		}

		//data
		get data(): void {
			return this.componentProperties.data;
		}

		set data(newValue) {
			this.componentProperties.data = newValue;
			this.renderComponent();
		}
	};
