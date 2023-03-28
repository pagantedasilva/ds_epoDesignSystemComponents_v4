import React, { useState } from 'react';
import { Editor } from '..';
// import { Editor as ClassicEditor } from '../../../../../lib-epods-react-ckeditor5/dist';
import { StandardClausesDialog } from '../../Plugins/StandardClauses/StandardClausesDialog';
import { Button } from 'baseui/button';
// import { Editor as ClassicEditor } from '@epo/epods-react-ckeditor5';

export default {
	title: 'Forms/Editor',
	component: Editor,
	// argTypes: argTypes,
	// args: {
	// 	story: 'prod',
	// },
	// parameters: {
	// 	...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	// },
};

// export const PlaygroundLite = () => {
// 	const editorConfiguration = {
// 		toolbar: {
// 			items: [
// 				'standardClauses',
// 				'|',
// 				'undo',
// 				'redo',
// 				'|',
// 				'heading',
// 				'fontFamily',
// 				'fontSize',
// 				'|',
// 				'removeFormat',
// 				'bold',
// 				'italic',
// 				'underline',
// 				'strikethrough',
// 				'fontColor',
// 				'fontBackgroundColor',
// 				'subscript',
// 				'superscript',
// 				'highlight',
// 				'link',
// 				'bulletedList',
// 				'numberedList',
// 				'|',
// 				'outdent',
// 				'indent',
// 				'alignment',
// 				'-',
// 				'style',
// 				'|',
// 				'todoList',
// 				'horizontalLine',
// 				'imageUpload',
// 				'blockQuote',
// 				'insertTable',
// 				'pageBreak',
// 				'mediaEmbed',
// 				'specialCharacters',
// 				'|',
// 				'sourceEditing',
// 				'code',
// 				'codeBlock',
// 				'|',
// 				'findAndReplace',
// 			],
// 			shouldNotGroupWhenFull: true,
// 		},
// 		placeholder: 'Enter text here',
// 	};
// 	// const { Editor } = Builder(StandardClauses, 'standardClauses');
// 	/* {
// 		toolbar: ['undo', 'redo', '|', 'heading', '|', 'bold', 'italic', '|', 'numberedList', 'bulletedList'],
// 	}; */
// 	return <Editor editor={ClassicEditor} data={undefined} editorConfiguration={editorConfiguration}></Editor>;
// };

export const StandardClausesExample = () => {
	const dataSC: any = [
		{
			name: 'Summary of consultation',
			clauses: [
				{
					id: 'ckrapgyzk000001mw8lls0jex9',
					title: 'Summary of consultation',
					description:
						'A copy of the minutes of the consultation held on dd.mm.yyyy is enclosed for your information.',
				},
			],
		},
		{
			name: 'Deficiencies (with time-limit)',
			clauses: [
				{
					id: 'ckrapgyzk000001mw8lls0jex4',
					title: 'Deficiencies (with time-limit)',
					description:
						// eslint-disable-next-line @typescript-eslint/quotes
						"Your application does not meet the requirements of the European Patent Convention. The reasons for this are set out in the enclosed minutes.  /n/n  You're invited to remedy the indicated deficiencies within a period of XX months from notification of this communication. /n/n If you don't reply to this communication in time, your application will be deemed to be withdrawn (Article 94(4) EPC).",
				},
			],
		},
		{
			name: 'Claim translations',
			isOpen: false,
			clauses: [
				{
					id: 'ckrapgyzk000001mw8lls0jy9',
					title: 'Missing translation',
					description:
						'[English/German/French] translation of the claims is missing. \n\nPlease submit the missing translation before the expiry of the time limit set in the communication under Rule 71(3) EPC. This date is also indicated in the task. \n\nIf you do not do so within the time limit set, your application will be deemed withdrawn (Rule 71(7) EPC).',
				},
				{
					id: 'ckrapirag000101mwau094qa1',
					title: 'Mismatch in number of claims',
					description:
						'The number of claims in the document you have submitted as the [English/German/French] translation does not correspond to the number of claims in the document in the language of proceedings. \n\nTo prevent publishing the patent specification with a wrong translation, you can still submit a corrected document as the [English/German/French] translation before the expiry of the time limit set in the communication under Rule 71(3) EPC. This date is also indicated in the task.',
				},
				{
					id: 'ckrapj52q000201mw65abclhg',
					title: 'Different sets of claims for particular contracting states',
					description:
						'The application contains different sets of claims for particular contracting states. Translations of all the sets of claims must be filed. \n\nPlease submit the missing translations for the set of claims for [contracting state(s)] before the expiry of the time limit set in the communication under Rule 71(3) EPC. This date is also indicated in the task. \n\nIf you do not do so within the time limit set, your application will be deemed withdrawn (Rule 71(7) EPC).',
				},
			],
		},
		{
			name: 'Quality of documents',
			isOpen: false,
			clauses: [
				{
					id: 'ckrapwr10000001mpanhhaie9',
					title: 'Margins',
					description:
						'The examination as to formal requirements has revealed that the documents you have submitted do not meet the physical requirements prescribed in Rule 50(1) EPC since they do not have the prescribed minimum margins (Rule 46(1), 49(5) EPC). \n\nPlease submit corrected documents within a period of two months from the date of notification of this communication (the final date is also indicated on the task). \n\nIf you do not do so within the time limit set, your application will be deemed withdrawn (Art. 94(4) EPC).',
				},
				{
					id: 'ckrapwynw000101mphhff7yhl',
					title: 'Typeface',
					description:
						'The examination as to formal requirements has revealed that the documents you have submitted do not meet the physical requirements prescribed in Rule 50(1) EPC since the typeface is poor  (Rule 46(2), 49(2), (8) EPC). \n\nPlease submit corrected documents within a period of two months from the date of notification of this communication (the final date is also indicated on the task). \n\nIf you do not do so within the time limit set, your application will be deemed withdrawn (Art. 94(4) EPC).',
				},
				{
					id: 'ckrapx8hm000201mp0h5n9p79',
					title: 'Handwritten amendments',
					description:
						'The examination as to formal requirements has revealed that the documents you have submitted do not meet the physical requirements prescribed in Rule 50(1) EPC since they contain amendments which are neither typed nor printed (Rule 49(8) EPC). \n\nPlease submit corrected documents within a period of two months from the date of notification of this communication (the final date is also indicated on the task). \n\nIf you do not do so within the time limit set, your application will be deemed withdrawn (Art. 94(4) EPC).',
				},
			],
		},
		{
			name: 'Correction of priority claims',
			isOpen: false,
			clauses: [
				{
					id: 'ckrapxhi5000301mpftxv4w1b',
					title: 'Correction of priority declaration',
					description:
						'You have requested the correction of priority declaration. \n\nThe examining division is of the preliminary opinion that this request cannot be granted for the following reasons: \n\nYou are invited to file comments and/or evidence and to inform the Office whether you request an appealable decision. [Add if there is a pending general request for oral proceedings: Please also state if you maintain the request for oral proceedings for the request for correction.] \n\nYou have two months after notification of this communication to do so.',
				},
			],
		},
		{
			name: 'Changes to designated states',
			isOpen: false,
			clauses: [
				{
					id: 'ckrapy5kg000601mpeyktggoh',
					title: 'Correction of designated states',
					description:
						'You have requested the correction designated states to [add/exchange state(s)]. \n\nThe examining division is of the preliminary opinion that this request cannot be granted for the following reasons:\n\nYou are invited to file comments and/or evidence and to inform the Office whether you request an appealable decision. [Add if there is a pending general request for oral proceedings: Please also state if you maintain the request for oral proceedings for the request for correction.] \nYou have two months after notification of this communication to do so.',
				},
				{
					id: 'ckrapyb9j000701mphhckb42g',
					title: 'Application published and correction of designated states',
					description:
						'You have requested the correction designated states to [add/exchange state(s)]. \n\nThe examining division is of the preliminary opinion that this request cannot be allowed because the missing payment cannot be corrected under Rule 139 EPC. \n\n[insert explanation as needed] \nYou are invited to file comments and/or evidence and to inform the Office whether you request an appealable decision. [Add if there is a pending general request for oral proceedings: Please also state if you maintain the request for oral proceedings for the request for correction.] \n\nYou have two months after notification of this communication to do so.',
				},
			],
		},
		{
			name: 'Change/correction -  designation of inventors',
			isOpen: false,
			clauses: [
				{
					id: 'ckrapyuw6000901mp1gkz4t1s',
					title: 'Missing evidence for request of inventor data',
					description:
						'There is insufficient evidence to support your request for change of the inventor data. \n\nPlease submit supporting evidence such as the copy of an ID-card or a passport within a period of two months from the date of notification of this communication (the final date is also indicated on the task). Otherwise, we cannot carry out the change that you have requested.',
				},
				{
					id: 'ckrapz0sb000a01mp3uzxdtmj',
					title:
						'Request for deleting an inventor filed by APPR/FREP but consent of the wrongly designated person is missing.',
					description:
						'You have filed a request for deleting the designation of an inventor. \n\n We cannot carry out this deletion since your request was not accompanied by the consent of the wrongly designated person. \n\n Please submit a document indicating the consent of the wrongly designated person as required by Rule 21(1) EPC within a period of two months from the date of notification of this communication (the final date is also indicated on the task). Otherwise, we cannot carry out the change that you have requested.',
				},
			],
		},
	];

	const [isOpen, setIsOpen] = useState(false);

	const handleClose = () => {
		setIsOpen(false);
	};
	const handleSave = e => {
		console.log(e);
	};

	return (
		<div>
			<Button onClick={() => setIsOpen(true)}>Open standard clauses</Button>
			<StandardClausesDialog
				openModal={isOpen}
				standardCauses={dataSC}
				handleClose={handleClose}
				handleSave={handleSave}
			/>
		</div>
	);
};
