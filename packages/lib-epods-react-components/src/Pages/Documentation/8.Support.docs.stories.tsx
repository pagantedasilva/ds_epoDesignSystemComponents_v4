import React from 'react';
import { MdPreview } from './utils';
import Migration_guide from './markdown/Support/Migration_guide.md';
import Common_issues_guide from './markdown/Support/Common_issues_guide.md';
import Audit_guide from './markdown/Support/Audit_template.md';
import './style.scss';

export default {
    title: 'Documentation/Supporting Projects',
};

export const MigrationGuide = () => {
    return <MdPreview page={Migration_guide} />
}
export const CommonIssues = () => {
    return <MdPreview page={Common_issues_guide} />
}
export const AuditTemplate = () => {
    return <MdPreview page={Audit_guide} />
}