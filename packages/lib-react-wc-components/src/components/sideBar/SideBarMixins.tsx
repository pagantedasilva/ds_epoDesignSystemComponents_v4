export const SideBarMixins = (Superclass: any) =>
	class extends Superclass {
		initializeProps = (): void => {
			this.hasAttribute('collapse-button') ? (this.componentProperties.collapseButton = true) : null;
			this.hasAttribute('is-expanded') ? (this.componentProperties.isExpanded = true) : null;
			this.hasAttribute('align-items')
				? (this.componentProperties.alignItems = this.getAttribute('align-items'))
				: null;
			this.hasAttribute('title') ? (this.componentProperties.title = this.getAttribute('title')) : null;
			this.hasAttribute('width-expanded')
				? (this.componentProperties.widthExpanded = this.getAttribute('width-expanded'))
				: null;
			this.hasAttribute('scrollable') ? (this.componentProperties.scrollable = true) : null;
			this.hasAttribute('item-selected')
				? (this.componentProperties.itemSelected = this.getAttribute('item-selected'))
				: null;
		};
		//title
		get title(): void {
			return this.componentProperties.title;
		}

		set title(newValue) {
			this.componentProperties.title = newValue;
		}
		//scrollable
		get scrollable(): void {
			return this.componentProperties.scrollable;
		}

		set scrollable(newValue) {
			this.componentProperties.scrollable = newValue;
		}

		//items
		get items(): void {
			return this.componentProperties.items;
		}

		set items(newValue) {
			this.componentProperties.items = newValue;
			this.renderComponent();
		}

		//alignItems
		get alignItems(): void {
			return this.componentProperties.alignItems;
		}

		set alignItems(newValue) {
			this.componentProperties.alignItems = newValue;
			this.renderComponent();
		}
		//collapseButton
		get collapseButton(): void {
			return this.componentProperties.collapseButton;
		}

		set collapseButton(newValue) {
			this.componentProperties.collapseButton = newValue;
			this.renderComponent();
		}
		//widthExpanded
		get widthExpanded(): void {
			return this.componentProperties.widthExpanded;
		}

		set widthExpanded(newValue) {
			this.componentProperties.widthExpanded = newValue;
			this.renderComponent();
		}
		//isExpanded
		get isExpanded(): void {
			return this.componentProperties.isExpanded;
		}

		set isExpanded(newValue) {
			this.componentProperties.isExpanded = newValue;
			this.renderComponent();
		}
		//itemSelected
		get itemSelected(): void {
			return this.componentProperties.itemSelected;
		}

		set itemSelected(newValue) {
			this.componentProperties.itemSelected = newValue;
			this.renderComponent();
		}
	};
