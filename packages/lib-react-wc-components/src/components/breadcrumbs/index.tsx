import { webComponentHoc } from '../../utils/hoc';
import { StBreadcrumbs as Breadcrumbs } from '@epo/epods-react-components';
import { BreadcrumbsMixins } from './BreadcrumbsMixins';

//Attributes to change
const attr = ['items'];
export const breadcrumbs = webComponentHoc('epo-breadcrumbs', Breadcrumbs, attr, BreadcrumbsMixins);
