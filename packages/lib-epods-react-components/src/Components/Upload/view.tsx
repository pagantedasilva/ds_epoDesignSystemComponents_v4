import { useStyletron } from 'baseui';
import { FileUpload, FileUploadHeaderTemplateOptions, ItemTemplateOptions } from 'primereact/fileupload';
import React, { useState } from 'react';
import { Button, Icon } from '..';
import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { MIcon } from '../Icon';
import { languageProvider } from './i18n';
import { IDummyProps } from './types';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

const EmptyTemplate = ({ dragDropLabel, auto }: any) => {
	const [useCss] = useStyletron();
	return (
		<div className={'p-m-0 ' + useCss({ display: 'flex', alignItems: 'center', padding: 'var(--epods--space-inset-l) var(--epods--space-inset-l)' })}>
			<MIcon
				className={useCss({ alignSelf: 'center' })}
				icon="file_upload"
				color="var(--epods--color-text-secondary)"
				size="var(--epods--icon-small)"
			/>
			<span className={useCss({ paddingLeft: '10px', textOverflow: 'ellipsis', alignSelf: 'center' })}>{dragDropLabel}</span>
		</div>
	);
};

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { ...rest } = props;
	const cssVersion = `epo-upload-${meta.version}`;
	const [useCss] = useStyletron();

	const [totalSize, setTotalSize] = useState(0);

	const onTemplateSelect = (e) => {
		let _totalSize = totalSize;
		let files = e.files;

		Object.keys(files).forEach((key) => {
			_totalSize += files[key].size || 0;
		});

		setTotalSize(_totalSize);
	};

	const onTemplateUpload = (e) => {
		console.log(e)
		let _totalSize = 0;

		e.files.forEach((file) => {
			_totalSize += file.size || 0;
		});

		setTotalSize(_totalSize);
	};

	const onTemplateClear = () => {
		setTotalSize(0);
	};

	const emptyTemplate = () => {
		return (
			<EmptyTemplate
				dragDropLabel={
					props.dragDropLabel
						? props.dragDropLabel
						: props.auto
							? languageProvider.en.dragDropAreaAuto
							: languageProvider.en.dragDropArea
				}
				auto={props.auto}
			/>
		);
	};

	const headerTemplate = (options: FileUploadHeaderTemplateOptions) => {
		const { className, chooseButton, uploadButton, cancelButton } = options;

		return (
			<div className={`${className} ${useCss({ border: 'none', paddingLeft: '0px', paddingRight: '0px' })}`} style={{ backgroundColor: 'transparent', display: 'flex', alignItems: 'center' }}>
				{chooseButton}
				<div className="flex align-items-center gap-3 ml-auto">
					{totalSize ? cancelButton : (<></>)}
					{uploadButton}
				</div>
			</div>
		);
	};

	const itemTemplate = (file: any, options: ItemTemplateOptions) => {
		const containerStyle = useCss({
			display: 'flex',
			alignItems: 'center',
			padding: 'var(--epods--space-inset-l) var(--epods--space-inset-l)',
		});

		const nameStyle = useCss({
			flex: '1 1 auto',
			flexGrow: '1',
			textAlign: 'left',
			width: '60%'
		});

		const sizeStyle = useCss({
			textAlign: 'center',
			flex: '1 1 auto',
		});

		const removeElementStyle = useCss({
			flex: '1 1 auto',
		});

		const removeButton = (
			<Button
				aria-label='delete-item'
				theme="minimal"
				className={`${useCss({ backgroundColor: 'transparent', color: 'var(--epods--color-text-primary)' })}`}
				onClick={() => { options.removeElement.props.children.props.onClick() }}
			>
				<Icon icon="close" onClick={() => { options.removeElement.props.children.props.onClick() }} />
			</Button>
		);

		return (
			<div className={containerStyle}>
				<div className={nameStyle}>{file.name}</div>
				<div className={sizeStyle}>{file.size / 1000}KB</div>
				<div className={removeElementStyle}>{removeButton}</div>
			</div>
		);
	};

	const createButtonOptions = (label, icon, backgroundColor, textColor, hoverColor, activeColor, disabledColor, disabledBackgroundColor) => ({
		label: label || languageProvider.en[label + 'Label'],
		icon: icon,
		style: {
			fontSize: `var(--epods--button-default-font-size)`,
			lineHeight: `var(--epods--button-default-line-height)`,
			fontWeight: 200,
			paddingTop: `var(--epods--button-default-vertical-padding)`,
			paddingBottom: `var(--epods--button-default-vertical-padding)`,
			paddingLeft: `var(--epods--button-default-horizontal-padding)`,
			paddingRight: `var(--epods--button-default-horizontal-padding)`,
			height: `var(--epods--button-default-height)`,
			backgroundColor: backgroundColor,
			color: textColor,
			fill: textColor,
			':hover': {
				color: textColor,
				fill: textColor,
				backgroundColor: hoverColor,
				textDecoration: 'none !important',
			},
			':active': {
				backgroundColor: activeColor,
				color: textColor,
				fill: textColor,
			},
			':disabled, [aria-disabled="true"]': {
				backgroundColor: disabledBackgroundColor,
				color: disabledColor,
				fill: disabledColor,
				cursor: 'default',
			},
			':visited': {
				color: textColor,
			},
		}
	});

	const chooseOptions = createButtonOptions(
		'choose',
		<MIcon icon="add" size="small" className={`${useCss({ paddingRight: '2px' })}`} />,
		'var(--epods--color-bg-tertiary)',
		'var(--epods--color-text-button-tertiary)',
		'var(--epods--color-bg-tertiary-hover)',
		'var(--epods--color-bg-tertiary-active)',
		'var(--epods--color-text-button-tertiary-disabled)',
		'var(--epods--color-bg-tertiary-disabled)'
	);

	const uploadOptions = createButtonOptions(
		'upload',
		<MIcon icon="file_upload" size="small" className={`${useCss({ paddingRight: '2px' })}`} />,
		'var(--epods--color-bg-primary)',
		'var(--epods--color-text-button)',
		'var(--epods--color-bg-primary-hover)',
		'var(--epods--color-bg-primary-active)',
		'var(--epods--color-text-button)',
		'var(--epods--color-bg-primary-disabled)'
	);

	const cancelOptions = createButtonOptions(
		'cancel',
		<MIcon icon="delete_sweep" color='inherit' size="small" className={`${useCss({ paddingRight: '2px' })}`} />,
		'var(--epods--color-bg-secondary)',
		'var(--epods--color-text-button-secondary)',
		'var(--epods--color-bg-secondary-hover)',
		'var(--epods--color-bg-secondary-active)',
		'var(--epods--color-text-button-secondary-disabled)',
		'var(--epods--color-bg-secondary-disabled)'
	);


	return (
		<div

			data-testid={'epo-ds-fileupload-testid'}
			data-epo={cssVersion}
			{...{ part: cssVersion, mode: props.mode }}
			className={cssVersion + ' ' + props.mode}
		>
			<FileUpload
				ref={ref}
				{...rest}
				itemTemplate={itemTemplate}
				emptyTemplate={emptyTemplate} onUpload={onTemplateUpload} onSelect={onTemplateSelect} onError={onTemplateClear}
				onClear={onTemplateClear} headerTemplate={headerTemplate}
				chooseOptions={chooseOptions} uploadOptions={uploadOptions} cancelOptions={cancelOptions}
				mode={props.mode || 'advanced'}
				auto={props.auto || false}
				contentClassName={`${useCss({ padding: '0', border: 'dashed 1px', borderRadius: '5px', borderColor: 'var(--epods--color-border)' })}`}
				{...getBaseCustomProps(props)} />
		</div>
	);
}
)