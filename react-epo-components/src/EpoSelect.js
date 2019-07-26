import Rendered from '@epo/react-vaadin-components/src/Rendered.js';
import { EpoCustomComponent } from './EpoCustomElement.js';
import '@epo/epo-select';

import ReactDOM from 'react-dom';

export class EpoSelect extends Rendered(EpoCustomComponent('epo-select')) {

  /**
   * Creation and nesting of `epo-list-box` and `epo-item` components in
   * the `epo-select`
   */
  componentDidMount() {
    if (this.props.items) {

      const items = this.props.items
      const container = ReactDOM.findDOMNode(this); //get DOM node of the react component

      /**
       * /Generate DOM content, append it to the `root` element and control the state
       * of the host element by accessing `select`.
       */
      container.renderer = function (root) {
        if (root.firstChild) {                     //root is `vaadin-select-overlay`
          return;
        }
        const listBox = window.document.createElement('epo-list-box');
        if (items)
          items.map(item => {
            const itemComponent = window.document.createElement('epo-item');
            for (let el in item) {                //Set attributes to `epo-item` 
              if (item.textContent)
                itemComponent.textContent = item.textContent;
              else
                itemComponent.setAttribute(el, item[el])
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
