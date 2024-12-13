import Plugin from '@ckeditor/ckeditor5-core/src/plugin';
import ButtonView from '@ckeditor/ckeditor5-ui/src/button/buttonview';
import { BaseProvider, StandardClauses, StandardClausesNext, Theme } from '@epo/epods-react-components';
import React from 'react';
import * as ReactDOM from 'react-dom';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import standardClauses from '../../assets/icons/standard_clauses.svg';
import OpenStandardClauses from './openstandardclauses';

export default class StandardClausesUI extends Plugin {
  init() {
    const editor = this.editor;
    const model = editor.model;
    this.editor.commands.add('openStandardClauses', new OpenStandardClauses(this.editor));

    // Setting inputs
    const isRichVersion = this.editor.config.get('standardClauses.isRichVersion');
    const standardClausesData = this.editor.config.get('standardClauses.standardClausesData');
    const dialogWrapperRef = this.editor.config.get('standardClauses.dialogWrapperRef');
    const StandardClausesComponent = isRichVersion ? StandardClausesNext : StandardClauses;
    const prefix = isRichVersion ? 'epo-cke5-StandardClauses-rich-' : 'epo-cke5-StandardClauses-';

    // Check if we got an external ref to append the modal into
    let dialogWrapper = null;

    if (dialogWrapperRef) {
      dialogWrapper = dialogWrapperRef.current;
    } else {
      dialogWrapper = document.createElement('div');
      dialogWrapper.id = 'root-standard-clauses';
      document.body.appendChild(dialogWrapper);
    }

    const engine = new Styletron({
      prefix: prefix,
      container: dialogWrapper.getRootNode().head || dialogWrapper.getRootNode(), // If head element does not exist we deduce we are inside shadowDoM
    });

    editor.ui.componentFactory.add('standardClauses', (locale) => {
      // The button will be an instance of ButtonView
      const button = new ButtonView(locale);

      button.set({
        label: 'Add Standard clause',
        icon: standardClauses,
        tooltip: true,
      });

      const SCInput = (isOpen) => {
        return {
          openModal: isOpen,
          handleClose: () => {
            renderComponent(SCInput(false));
          },
          handleSave: (text) => {
            model.change(() => {
              const viewFragment = editor.data.processor.toView(text);
              const modelFragment = editor.data.toModel(viewFragment);
              model.insertContent(modelFragment);
            });
          },
          standardCauses: standardClausesData,
          mountNode: dialogWrapper,
        };
      };

      const renderComponent = (props) => {
        const el = React.createElement(StyletronProvider, {
          value: engine,
          children: React.createElement(BaseProvider, {
            theme: Theme,
            children: React.createElement(StandardClausesComponent, props),
          }),
        });
        ReactDOM.render(el, dialogWrapper);
      };

      // Listening for Escape to close the modal if open
      dialogWrapper.getRootNode().addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          renderComponent(SCInput(false));
        }
      });

      // On click on the backdrop we close the modal
      dialogWrapper.addEventListener('click', (event) => {
        // Backdrop is the direct child of the element with data-baseweb="modal"
        if (event.target.parentElement.getAttribute('data-baseweb') === 'modal') {
          renderComponent(SCInput(false));
        }
      });

      //Execute a callback function when the button is clicked
      button.on('execute', () => {
        renderComponent(SCInput(true));
      });
      return button;
    });
  }
}
