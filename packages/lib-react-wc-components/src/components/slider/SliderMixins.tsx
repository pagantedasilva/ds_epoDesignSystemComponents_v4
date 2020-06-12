export const SliderMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.componentProperties.value = [0];

			// this.hasAttribute("min") ? this.componentProperties.min =  parseInt(this.getAttribute("min"))  : null;
			// this.hasAttribute("max") ? this.componentProperties.max =  parseInt(this.getAttribute("max"))  : null;
			// this.hasAttribute("step") ? this.componentProperties.step =  parseInt(this.getAttribute("step"))  : null;
			this.hasAttribute('slider-type')
				? (this.componentProperties.sliderType = this.getAttribute('slider-type'))
				: null;
		};
		//value
		get value(): void {
			return this.componentProperties.value;
		}

		set value(newValue) {
			this.componentProperties.value = newValue;
			this.renderComponent();
		}
		//min
		get min(): void {
			return this.componentProperties.min;
		}

		set min(newValue) {
			this.componentProperties.min = newValue;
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

		//step
		get step(): void {
			return this.componentProperties.step;
		}

		set step(newValue) {
			this.componentProperties.step = newValue;
			this.renderComponent();
		}
		//onChange
		get onChange(): void {
			return this.componentProperties.onChange;
		}

		set onChange(newValue) {
			this.componentProperties.onChange = newValue;
			this.renderComponent();
		}
		//sliderType
		get sliderType(): void {
			return this.componentProperties.sliderType;
		}

		set sliderType(newValue) {
			this.componentProperties.sliderType = newValue;
			this.renderComponent();
		}
	};
