import Rendered from '@epo/react-vaadin-components/src/Rendered.js';

import { EpoCustomComponent } from './EpoCustomElement.js';
import '@epo/epo-dropdown';

import ReactDOM from 'react-dom';

export class EpoDropdown extends Rendered(EpoCustomComponent('epo-dropdown')) {

  componentDidMount() {
    this._createRenderContainerEpo();
  }
  componentDidUpdate() {
    this._createRenderContainerEpo()
  }
  
  /**
   * Creation and nesting of `epo-list-box` and `epo-item` components in
   * the `epo-dropdown`
   */
  _createRenderContainerEpo() {
    if (this.props.items) {

      let items = this.props.items
      const container = ReactDOM.findDOMNode(this); //get DOM node of the react component

      /**
       * /Generate DOM content, append it to the `root` element and control the state
       * of the host element by accessing `dropdown`.
       */
      container.renderer = function (root) {
        if (root.firstChild) {                     //root is `vaadin-select-overlay`
          return;
        }
        const listBox = window.document.createElement('epo-list-box');
        items.map(item => {
          const itemComponent = window.document.createElement('epo-item');
          for (let el in item) {                //Set attributes to `epo-item` 
            if (el == "textContent") {
              itemComponent.textContent = item.textContent;
            } else {
              itemComponent.setAttribute(el, item[el])
            }
          }
          listBox.appendChild(itemComponent);
        });
        root.appendChild(listBox);
      };
    }
  }
  _createRenderContainer() {
    return document.createElement('epo-list-box');
  }
}
