import Plugin from '@ckeditor/ckeditor5-core/src/plugin';
import ButtonView from '@ckeditor/ckeditor5-ui/src/button/buttonview';
import { BaseProvider, StandardClauses, Theme } from '@epo/epods-react-components-ckeditor-alpha';
import React from 'react';
import * as ReactDOM from 'react-dom';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import standardClauses from '../../assets/icons/standardClauses.svg';
import OpenStandardClauses from './openstandardclauses';

export default class StandardClausesUI extends Plugin {
	init() {
		const editor = this.editor;
		const model = editor.model;
		this.editor.commands.add('openStandardClauses', new OpenStandardClauses(this.editor));
		const engine = new Styletron({ prefix: 'epo-cke5-StandardClauses-' });
		const { standardClausesData } = this.editor.config.get('standardClauses');
		const dialogWrapperRef = this.editor.config.get('standardClauses.dialogWrapperRef');
		editor.ui.componentFactory.add('standardClauses', locale => {
			// The button will be an instance of ButtonView
			const button = new ButtonView(locale);

			button.set({
				label: 'Add Standard clause',
				icon: standardClauses,
				tooltip: true,
			});

			//Execute a callback function when the button is clicked
			button.on('execute', () => {
				const dataSC = standardClausesData;
				console.log('dialogWrapperRef: ', dialogWrapperRef.current);
				const dialogWrapper = dialogWrapperRef.current || document.createElement('div');
				dialogWrapper.id = 'root-standard-clauses';
				document.body.appendChild(dialogWrapper);
				const SCInput = {
					openModal: true,
					handleClose: () => dialogWrapper.remove(),
					handleSave: text => {
						model.change(writer => {
							const textNode = writer.createText(text);
							model.insertContent(textNode, editor.model.document.getRoot(), 'end');
						});
					},
					standardCauses: dataSC,
				};
				const el = React.createElement(StyletronProvider, {
					value: engine,
					children: React.createElement(BaseProvider, {
						theme: Theme,
						children: React.createElement(StandardClauses, SCInput),
					}),
				});
				ReactDOM.render(el, dialogWrapper);
			});
			return button;
		});
	}
}
