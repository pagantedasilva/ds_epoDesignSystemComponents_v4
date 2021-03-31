import React, { useEffect } from 'react';

import { IDummyProps } from './types';
import './styles.scss';
//import styles from './styles.module.css';
// import { StyleSheet, css } from 'aphrodite';
import { Icon } from '../Icon';
import { Feedback } from '../Feedback';
import { toaster, ToasterContainer } from 'baseui/toast';
import { BaseProvider, useStyletron } from 'baseui';
import { Button } from '../Button';
import { languageProvider } from './i18n';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

import { FileUpload, FileUploadProps } from 'primereact/fileupload';
import { getBaseCustomProps } from "../../Utilities/types/SharedProps";

const EmptyTmpt = () => {
	//const [css, theme]: any = useStyletron();
	const [useCss] = useStyletron();
	return (
		<div className={'p-m-0 ' + useCss({ padding: '22px 17px', display: 'flex', alignItems: 'center' })}>
			<Icon icon="publish" color="rgb(159, 164, 170)"></Icon>
			<span>{languageProvider.en.dragdropArea}</span>
		</div>
	);
};

export const View = (props: FileUploadProps) => {
	const [list, setList] = React.useState<any>([]);

	// const _notificationContainer = React.createRef<HTMLDivElement>();
	//
	// const deleteToast = (id: any) => {
	// 	const index = list.findIndex((e: any) => e.id === id);
	// 	list.splice(index, 1);
	// 	setList([...list]);
	// };

	// const onUploadHandler = (event: { xhr: XMLHttpRequest; files: any }) => {
	// 	console.log('Call uploader', event);
	//
	// 	const regex = /(<([^>]+)>)/gi;
	// 	// setList([...list, { type: 'positive', text: event.xhr.response.replace(regex, '') }]);
	// 	props.onUpload && props.onUpload(event);
	// };

	const onErrorHandler = (event: { xhr: XMLHttpRequest; files: any }) => {
		const regex = /(<([^>]+)>)/gi;
		setList([...list, { type: 'negative', text: event.xhr.response.replace(regex, '') }]);
		props.onError && props.onError(event);
	};

	const myUploader = event => {
		//event.files == files to upload
		console.log(event.files);
	}

	const onUpload = () => {
		// toast.current.show({severity: 'info', summary: 'Success', detail: 'File Uploaded'});
		console.log('upload is called');
	}

	// return <FileUpload name="demo[]" url="./upload" customUpload uploadHandler={myUploader} multiple accept="image/*" maxFileSize={1000000} emptyTemplate={() => <EmptyTmpt />} />

	return <FileUpload
		chooseLabel={languageProvider.en.chooseLabel}
		cancelLabel={languageProvider.en.cancelLabel}
		// customUpload
		// onUpload={({ xhr, files }) => onUploadHandler({ xhr, files })}
		// uploadHandler={onUploadHandler}
		// onError={({ xhr, files }) => onErrorHandler({ xhr, files })}
		emptyTemplate={() => <EmptyTmpt />}
		multiple={props.multiple || true}
		mode={props.mode || 'advanced'}
		auto={props.auto || false}
		// onSelect={(e: any) => console.log('files selected')} // NOT WORKING :: PRIME BUG
		{...props}
		{...getBaseCustomProps(props)}
	/>

	<FileUpload name="demo[]" url="./upload.php" onUpload={onUpload} multiple accept="image/*" maxFileSize={1000000}

	// return (
	// 	<div>
	// 		{/*<BaseProvider theme={Theme}>*/}
	// 			<FileUpload
	// 				chooseLabel={languageProvider.en.chooseLabel}
	// 				cancelLabel={languageProvider.en.cancelLabel}
	// 				onUpload={({ xhr, files }) => onUploadHandler({ xhr, files })}
	// 				onError={({ xhr, files }) => onErrorHandler({ xhr, files })}
	// 				emptyTemplate={() => <EmptyTmpt />}
	// 				multiple={props.multiple || true}
	// 				mode={props.mode || 'advanced'}
	// 				auto={props.auto || false}
	// 				// onSelect={(e: any) => onSelectHandler(e)} // NOT WORKING :: PRIME BUG
	// 				{...props}
	// 			/>
	// 			{/*<div ref={_notificationContainer}>*/}
	// 			{/*	{list.map((key: any, index: number) => {*/}
	// 			{/*		return (*/}
	// 			{/*			<Feedback*/}
	// 			{/*				key={index}*/}
	// 			{/*				/* autohide // TODO: review and enable again*/*/}
	// 			{/*				className="mt-m"*/}
	// 			{/*				kind={key.type}*/}
	// 			{/*				text={key.text}*/}
	// 			{/*				onClose={() => deleteToast(index)}*/}
	// 			{/*			/>*/}
	// 			{/*		);*/}
	// 			{/*	})}*/}
	// 			{/*</div>*/}
	// 		{/*</BaseProvider>*/}
	// 	</div>
	// );
};
