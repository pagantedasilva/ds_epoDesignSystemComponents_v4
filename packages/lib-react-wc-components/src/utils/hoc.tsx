import React from 'react';
import ReactDOM from 'react-dom';

import ReactHtmlParser from 'react-html-parser';

import { Client as Styletron } from 'styletron-engine-atomic';

import { withStyletron } from '@epo/epods-react-components';

const engine = new Styletron({ prefix: 'epo-wc' });

/**
 * High order component in which the web component is defined
 * @param tagName
 * @param ReactComponent
 */
export const webComponentHoc = (tagName: string, ReactComponent: any, attr: string[], ComponentMixins: any): void => {
	class Wrapper extends ComponentMixins(HTMLElement) {
		mountPoint: HTMLElement | undefined;
		childrenOriginal: JSX.Element | undefined;
		componentAttributes: any = {};
		componentProperties: any = {};

		connectedCallback(): void {
			this.initializeProps();
			this.renderComponent();
		}

		disconnectedCallback(this: any): void {
			ReactDOM.unmountComponentAtNode(this);
		}
		static get observedAttributes(): string[] {
			return attr;
		}

		attributeChangedCallback(name: React.ReactText, oldVal: any, newVal: any): void {
			const tmp = oldVal ? newVal : newVal; // fixes to avoid error on build
			this.componentAttributes[name] = tmp;
			this.renderComponent();
		}
		reactProps(): { componentAttributes: any; componentProperties: any } {
			return { ...this.componentAttributes, ...this.componentProperties };
		}
		/**
		 * Render the React component asociated to the Web Component
		 */
		renderComponent(this: any): void {
			if (!this.mountPoint) {
				this.mountPoint = document.createElement('epods-div');
				this.appendChild(this.mountPoint);
				this.childrenOriginal = this.getSubTree(this);
			}

			/* if (tagName == 'epo-dossier-input'){
				const StReactComponent = withStyletron({engine: engine})(ReactComponent);
				ReactDOM.render(
					<StReactComponent {...this.reactProps()} engine={engine}>
						{this.childrenOriginal}
					</StReactComponent>,
					this,
				);
			} else { */
			ReactDOM.render(
				<ReactComponent {...this.reactProps()} engine={engine}>
					{this.childrenOriginal}
				</ReactComponent>,
				this,
			);
			// }
		}

		/**
		 * Return the children nodes of the  Web Component (Must be textContent or React components)
		 * @param domNode
		 */
		getSubTree(domNode: this): JSX.Element {
			const childs = [...domNode.childNodes];
			childs.slice(1, -1);
			const wrap = document.createElement('div');
			childs.forEach(i => {
				wrap.appendChild(i);
			});
			return <span>{ReactHtmlParser(wrap.innerHTML)}</span>;
		}
	}
	customElements.define(tagName, Wrapper);
};
