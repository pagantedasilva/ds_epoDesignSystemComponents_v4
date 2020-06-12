import { webComponentHoc } from '../../utils/hoc';
import { TableTree } from '@epo/epods-react-components';
import { TableTreeMixins } from './TableTreeMixins';

//Attributes to change
const attr = ['headers', 'data', 'overflowX'];
export const tableTree = webComponentHoc('epo-table-tree', TableTree, attr, TableTreeMixins);
