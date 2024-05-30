import { FileUploadHeaderTemplateOptions, FileUploadSelectEvent, FileUploadUploadEvent, ItemTemplateOptions } from "primereact/fileupload";
import React from 'react';
import { FileUploadProps } from ".";
import { Button } from "../Button";
import { MIcon } from "../Icon";
import { languageProvider } from "./i18n";

const EmptyTemplate = ({ dragDropLabel }: any) => {
    return (
        <div className="p-m-0 p-fileupload-emptyTemplate">
            <MIcon
                className="p-fileupload-icon"
                icon="file_upload"
                color="var(--epods--color-text-secondary)"
                size="var(--epods--icon-small)"
            />
            <span className="p-fileupload-dragDropLabel">
                {dragDropLabel}
            </span>
        </div>
    );
};

export const onTemplateSelect = (
    totalSize: number, setTotalSize: React.Dispatch<React.SetStateAction<number>>, e: FileUploadSelectEvent
) => {
    let _totalSize = totalSize;
    let files = e.files;

    Object.keys(files).forEach((key) => {
        _totalSize += files[key].size || 0;
    });

    setTotalSize(_totalSize);
};

export const onTemplateUpload = (setTotalSize: React.Dispatch<React.SetStateAction<number>>, e: FileUploadUploadEvent) => {
    let _totalSize = 0;

    e.files.forEach((file) => {
        _totalSize += file.size || 0;
    });

    setTotalSize(_totalSize);
};

export const emptyTemplate = (props: FileUploadProps) => {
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

export const getHeaderTemplate = (totalSize: number, options: FileUploadHeaderTemplateOptions) => {
    const { className, chooseButton, uploadButton, cancelButton } = options;

    return (
        <div
            className={`${className} p-fileupload-headerTemplate`}
            style={{ backgroundColor: 'transparent', display: 'flex', alignItems: 'center' }}
        >
            {chooseButton}
            <div className="flex align-items-center gap-3 ml-auto">
                {totalSize ? cancelButton : (<></>)}
                {uploadButton}
            </div>
        </div>
    );
};

export const getItemTemplate = (setTotalSize: React.Dispatch<React.SetStateAction<number>>, file: any, options: ItemTemplateOptions) => {
    const removeButton = (
        <Button
            aria-label='delete-item'
            theme="minimal"
            className="p-fileupload-removeButton"
            onClick={() => {
                options.removeElement.props.children.props.onClick();

                let _totalSize = 0;

                options.files.forEach((file) => {
                    _totalSize += file.size || 0;
                });

                setTotalSize(_totalSize);
            }}
        >
            <MIcon icon="close" />
        </Button>
    );

    return (
        <div className="p-m-0 p-fileupload-emptyTemplate">
            <div className="p-fileupload-nameStyle">{file.name}</div>
            <div className="p-fileupload-sizeStyle">{file.size / 1000}KB</div>
            <div className="p-fileupload-removeElementStyle">{removeButton}</div>
        </div>
    );
};
