import ReactDOM from 'react-dom';
import { EpoCustomComponent } from './EpoCustomElement.js';
import '@epo/epo-table/all-imports';

export class EpoTable extends EpoCustomComponent('epo-table') {
  constructor() {
    super();
    this.propertyBlacklist.push('rowDetailsRenderer');
  }

  _configRef(table) {
    if (this.props.rowDetailsRenderer) {
      table.rowDetailsRenderer = table.rowDetailsRenderer || ((root, table, model) => {
        ReactDOM.render(this.props.rowDetailsRenderer(model), root);
      });
    }
  }
}

export class EpoTableColumn extends EpoCustomComponent('epo-table-column') {
  constructor() {
    super();
    this.propertyBlacklist.push('renderer');
  }

  _configRef(column) {
    if (this.props.renderer) {
      column.renderer = column.renderer || ((root, table, model) => {
        ReactDOM.render(this.props.renderer(model), root);
      });
    }

    if (this.props.headerComponent) {
      column.headerRenderer = column.headerRenderer || ((root) => {
        ReactDOM.render(this.props.headerComponent, root);
      });
    }
  }
}

export class EpoTableColumnGroup extends EpoCustomComponent('epo-table-column-group') {}

export class EpoTableSelectionColumn extends EpoTableColumn {
  constructor() {
    super();
    this.tagName = 'epo-table-selection-column';
  }
}

export class EpoTableSortColumn extends EpoTableColumn {
  constructor() {
    super();
    this.tagName = 'epo-table-sort-column';
  }
}

export class EpoTableFilterColumn extends EpoTableColumn {
  constructor() {
    super();
    this.tagName = 'epo-table-filter-column';
  }
}

export class EpoTableTreeColumn extends EpoTableColumn {
  constructor() {
    super();
    this.tagName = 'epo-table-tree-column';
  }
}
