import { ChevronRight } from 'baseui/icon';
import React, { ReactNode, useEffect, useRef, useState } from 'react';
import { DataTree, Row } from '..';
import { Dropdown } from '../..';
import { Email } from '../../../Icons/Email';
import { KeyboardArrowDown } from '../../../Icons/KeyboardArrowDown';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Tag } from '../../Tag';
import { Tooltip } from '../../Tooltip';
import {
    asyncDataBMCD,
    BMCDParent,
    brands,
    carBrands,
    carColors,
    cars,
    data,
    dataBMCD,
    folderStructureData
} from '../exampleData';

export default {
  title: 'Information/DataTree',
  component: DataTree,
};

export const Info = (props: any) => {
  return (
    <DataTree value={folderStructureData} {...props}>
      <Column
        field="name"
        header="Lorem Ipsum is simply dummy text of the printing and typesetting industry"
        expander
      ></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
    </DataTree>
  );
};

export const ReorderableColumns = () => {
  return (
    <DataTree value={folderStructureData} reorderableColumns>
      <Column field="name" header="Name" expander></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
    </DataTree>
  );
};

export const Responsive = (props: any) => {
  const nameTemplate = (node: any) => {
    return (
      <>
        <span>{node.data.name}</span>
        <span className="sm-visible"> {node.data.size}</span>
        <span className="sm-visible"> {node.data.type}</span>
      </>
    );
  };

  const header = (
    <div className="p-treetable-title p-treetable-divider">
      <h3>Responsive TreeTable</h3>
    </div>
  );
  return (
    <div className="treetable-responsive-demo">
      <DataTree value={folderStructureData} header={header}>
        <Column field="name" header="Name" body={nameTemplate} expander></Column>
        <Column field="size" header="Size" headerClassName="sm-invisible" bodyClassName="sm-invisible"></Column>
        <Column field="type" header="Type" headerClassName="sm-invisible" bodyClassName="sm-invisible"></Column>
      </DataTree>
    </div>
  );
};

export const Templating = (props: any) => {
  const actionTemplate = () => {
    return (
      <div>
        <Button iconBefore="edit"></Button>
      </div>
    );
  };
  const header = (
    <div className="p-treetable-title p-treetable-divider">
      <h3>Responsive TreeTable</h3>
    </div>
  );

  const footer = (
    <div style={{ textAlign: 'left' }}>
      <Button iconBefore="menu" />
    </div>
  );
  return (
    <DataTree value={folderStructureData} header={header} footer={footer}>
      <Column field="name" header="Name" expander></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
      <Column body={actionTemplate} style={{ textAlign: 'center', width: '8em' }} />
    </DataTree>
  );
};

export const Paginator = () => {
  const [globalFilter1, setGlobalFilter1] = useState(null);
  const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);

  const treeTableFuncMap = {
    globalFilter1: setGlobalFilter1,
  };

  const getHeader = (globalFilterKey) => {
    return (
      <>
        <div className="p-treetable-title p-treetable-divider">
          <h3>Table title</h3>
          <div className="p-treetable-search">
            <Input
              type="search"
              onChange={(e) => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
              placeholder="Global Search"
              aria-label="Real label"
              iconBefore="search"
            />
          </div>
        </div>
      </>
    );
  };

  let header1 = getHeader('globalFilter1');
  const placeholder = 'Placeholder';

  const textBodyTemplate = (value) => {
    return <p>{value.data.text}</p>;
  };

  const tagBodyTemplate = (value) => {
    return <Tag closeable={false}>{value.data.tag}</Tag>;
  };

  const linkBodyTemplate = (value) => {
    return <Link>{value.data.link}</Link>;
  };
  const descriptionBodyTemplate = (value) => {
    return <p>{value.data.description}</p>;
  };

  const badgeBodyTemplate = (value) => {
    return <Badge theme="grey">{value.data.badge}</Badge>;
  };

  const buttonBodyTemplate = (value) => {
    return <Button theme="tertiary">{value.data.button}</Button>;
  };

  return (
    <DataTree
      value={data}
      data-epo="epo-data-tree"
      selectionKeys={selectedNodeKeys1}
      globalFilter={globalFilter1}
      header={header1}
      selectionMode="checkbox"
      sortingIconHide={true}
      sortMode="multiple"
      onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
      paginator
      rowsPerPage={3}
    >
      <Column
        field="title"
        header="title"
        expander
        filterPlaceholder={placeholder}
        filter
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="text"
        header="Subtitle"
        body={textBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="tag"
        header="Subtitle"
        body={tagBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="description"
        header="Subtitle"
        body={descriptionBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="link"
        header="Subtitle"
        body={linkBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        filterMatchMode="contains"
        field="badge"
        header="Subtitle"
        body={badgeBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        sortable
      ></Column>
      <Column
        filterMatchMode="contains"
        field="button"
        header="Subtitle"
        body={buttonBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        sortable
      ></Column>
    </DataTree>
  );
};

export const ToolbarPaginator = () => {
  const [globalFilter1, setGlobalFilter1] = useState(null);
  const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);

  const treeTableFuncMap = {
    globalFilter1: setGlobalFilter1,
  };

  const getHeader = (globalFilterKey) => {
    return (
      <>
        <div className="p-treetable-title p-treetable-divider">
          <h3>Table title</h3>
          <div className="p-treetable-search">
            <Input
              type="search"
              onChange={(e) => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
              placeholder="Global Search"
              aria-label="Real label"
              iconBefore="search"
            />
          </div>
        </div>
      </>
    );
  };

  let header1 = getHeader('globalFilter1');
  const placeholder = 'Placeholder';

  const textBodyTemplate = (value) => {
    return <p>{value.data.text}</p>;
  };

  const tagBodyTemplate = (value) => {
    return <Tag closeable={false}>{value.data.tag}</Tag>;
  };

  const linkBodyTemplate = (value) => {
    return <Link>{value.data.link}</Link>;
  };
  const descriptionBodyTemplate = (value) => {
    return <p>{value.data.description}</p>;
  };

  const badgeBodyTemplate = (value) => {
    return <Badge theme="grey">{value.data.badge}</Badge>;
  };

  const buttonBodyTemplate = (value) => {
    return <Button theme="tertiary">{value.data.button}</Button>;
  };

  return (
    <DataTree
      value={data}
      data-epo="epo-data-tree"
      selectionKeys={selectedNodeKeys1}
      globalFilter={globalFilter1}
      header={header1}
      selectionMode="checkbox"
      onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
      paginatorTemplate="Toolbar"
      paginator
      rowsPerPage={3}
    >
      <Column
        field="title"
        header="title"
        expander
        filterPlaceholder={placeholder}
        filter
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="text"
        header="Subtitle"
        body={textBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="tag"
        header="Subtitle"
        body={tagBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="description"
        header="Subtitle"
        body={descriptionBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        field="link"
        header="Subtitle"
        body={linkBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        sortable
      ></Column>
      <Column
        filterMatchMode="contains"
        field="badge"
        header="Subtitle"
        body={badgeBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        sortable
      ></Column>
      <Column
        filterMatchMode="contains"
        field="button"
        header="Subtitle"
        body={buttonBodyTemplate}
        filter
        filterPlaceholder={placeholder}
        sortable
      ></Column>
    </DataTree>
  );
};

export const Sort = () => {
  return (
    <>
      <h3>Single sort</h3>
      <DataTree value={folderStructureData} defaultSortOrder={-1}>
        <Column field="name" header="Name" expander sortable></Column>
        <Column field="size" header="Size" sortable></Column>
        <Column field="type" header="Type" sortable></Column>
      </DataTree>
      <br />
      <h3>Multiple sort</h3>
      <DataTree value={folderStructureData} sortMode="multiple" defaultSortOrder={-1}>
        <Column field="name" header="Name" expander sortable></Column>
        <Column field="size" header="Size" sortable></Column>
        <Column field="type" header="Type" sortable></Column>
      </DataTree>
    </>
  );
};

export const sortingIconHide = () => {
  return (
    <DataTree value={folderStructureData} sortingIconHide={true} sortMode="multiple">
      <Column field="name" header="Name" expander sortable></Column>
      <Column field="size" header="Size" sortable></Column>
      <Column field="type" header="Type" sortable></Column>
    </DataTree>
  );
};

export const Filter = (props: any) => {
  const [globalFilter, setGlobalFilter] = useState<any>(null);
  const [selectedBrand, setSelectedBrand] = useState<any>([]);
  const [selectedColors, setSelectedColors] = useState<any>([]);

  const dt = useRef<any>(null);

  const onBrandChange = (event: any) => {
    if (event.value.length == 0) {
      // dt.current.filter([], 'brand', 'equals');
    } else {
      // dt.current.filter(event.value[0].id, 'brand', 'equals');
      setSelectedBrand([event.value[0]]);
    }
  };

  const onColorChange = (event: any) => {
    console.log(event);
    if (event.value.length == 0) {
      console.log('if', dt);
      // dt.current.filter([], 'color', 'equals');
    } else {
      console.log('else', dt);
      // dt.current.filter(event.value[0].id, 'color', 'equals');
      setSelectedColors([event.value[0]]);
    }
  };

  const header = (
    <div style={{ textAlign: 'left' }}>
      <i className="pi pi-search" style={{ margin: '4px 4px 0 0' }}></i>
      <Input placeholder="Global Search" type="search" onChange={(e: any) => setGlobalFilter(e.target.value)} />
    </div>
  );

  const brandFilter = (
    <Dropdown
      placeholder="Select a Brand"
      value={selectedBrand}
      options={carBrands}
      onChange={onBrandChange}
      clearable
    />
  );
  const colorFilter = (
    <Dropdown placeholder="Select Colors" value={selectedColors} options={carColors} onChange={onColorChange} />
  );

  return (
    <DataTree
      forwardedRef={dt}
      value={cars}
      header={header}
      globalFilter={globalFilter}
      emptyMessage="No records found"
    >
      <Column field="vin" header="Vin" filter filterPlaceholder="Vin starts with" expander />
      <Column field="year" header="Year" filter filterPlaceholder="Year contains" filterMatchMode="contains" />
      <Column field="brand" header="Brand" filter filterElement={brandFilter} />
      <Column field="color" header="Color" filter filterElement={colorFilter} />
    </DataTree>
  );
};

export const Selection = (props: any) => {
  const [selectedNodeKey1, setSelectedNodeKey1] = useState<any>(null);
  const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);
  const [selectedNodeKeys2, setSelectedNodeKeys2] = useState<any>(null);

  return (
    <div>
      <h3>SINGLE</h3>
      <DataTree
        value={cars}
        selectionMode="single"
        selectionKeys={selectedNodeKey1}
        onSelectionChange={(e: any) => setSelectedNodeKey1(e.value)}
      >
        <Column field="vin" header="Vin" expander />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTree>
      <br />
      <h3>Multiple</h3>
      <DataTree
        value={cars}
        selectionMode="multiple"
        selectionKeys={selectedNodeKeys1}
        onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
        metaKeySelection={false}
      >
        <Column field="vin" header="Vin" expander />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTree>
      <br />
      <h3>Checkbox</h3>
      <DataTree
        value={cars}
        selectionMode="checkbox"
        selectionKeys={selectedNodeKeys2}
        onSelectionChange={(e: any) => setSelectedNodeKeys2(e.value)}
      >
        <Column field="vin" header="Vin" expander />
        <Column field="year" header="Year" />
        <Column field="brand" header="Brand" />
        <Column field="color" header="Color" />
      </DataTree>
    </div>
  );
};

export const ColumnGroup = (props: any) => {
  const headerGroup = (
    <ColumnGroup>
      <Row>
        <Column header="Brand" rowSpan={3} />
        <Column header="Sale Rate" colSpan={4} />
      </Row>
      <Row>
        <Column header="Sales" colSpan={2} />
        <Column header="Profits" colSpan={2} />
      </Row>
      <Row>
        <Column header="Last Year" />
        <Column header="This Year" />
        <Column header="Last Year" />
        <Column header="This Year" />
      </Row>
    </ColumnGroup>
  );
  const footerGroup = (
    <ColumnGroup>
      <Row>
        <Column footer="Totals:" colSpan={3} />
        <Column footer="$506,202" />
        <Column footer="$531,020" />
      </Row>
    </ColumnGroup>
  );

  return (
    <DataTree value={brands} headerColumnGroup={headerGroup} footerColumnGroup={footerGroup}>
      <Column field="brand" expander />
      <Column field="lastYearSale" />
      <Column field="thisYearSale" />
      <Column field="lastYearProfit" />
      <Column field="thisYearProfit" />
    </DataTree>
  );
};

export const Lazy = () => {
  const [nodes, setNodes] = useState<any>([]);
  const [first, setFirst] = useState<any>(0);
  const [rows, setRows] = useState<any>(10);
  const [loading, setLoading] = useState<any>(true);

  const loadNodes = (first: any, rows: any) => {
    const nodes: any = [];

    for (let i = 0; i < rows; i++) {
      const node = {
        key: first + i,
        data: {
          name: 'Item ' + (first + i),
          size: Math.floor(Math.random() * 1000) + 1 + 'kb',
          type: 'Type ' + (first + i),
        },
        leaf: false,
      };

      nodes.push(node);
    }

    return nodes;
  };
  useEffect(() => {
    setLoading(false);
    setNodes(loadNodes(first, rows));
  }, [first, rows]);

  const onExpand = (event: any) => {
    if (!event.node.children) {
      setLoading(true);

      setTimeout(() => {
        setLoading(false);
        const lazyNode = { ...event.node };

        lazyNode.children = [
          {
            data: {
              name: lazyNode.data.name + ' - 0',
              size: Math.floor(Math.random() * 1000) + 1 + 'kb',
              type: 'File',
            },
          },
          {
            data: {
              name: lazyNode.data.name + ' - 1',
              size: Math.floor(Math.random() * 1000) + 1 + 'kb',
              type: 'File',
            },
          },
        ];

        const nodesData = nodes.map((node: any) => {
          if (node.key === event.node.key) {
            node = lazyNode;
          }

          return node;
        });
        setLoading(false);
        setNodes(nodesData);
      }, 250);
    }
  };

  const onPage = (event: any) => {
    setLoading(true);

    //imitate delay of a backend call
    setTimeout(() => {
      setFirst(event.first);
      setRows(event.rows);
      setNodes(loadNodes(event.first, event.rows));
      setLoading(false);
    }, 500);
  };
  return (
    <DataTree
      value={nodes}
      lazy
      // totalRecords={totalRecords}
      // first={first}
      // rows={rows}
      onPage={onPage}
      onExpand={onExpand}
      loading={loading}
      paginatorTemplate="Toolbar"
      paginator
      rowsPerPage={3}
    >
      <Column field="name" header="Name" expander></Column>
      <Column field="size" header="Size"></Column>
      <Column field="type" header="Type"></Column>
    </DataTree>
  );
};

const EditDemo = (props: any) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(props.value);
  }, [props.value]);

  const findNodeByKey = (nodes: any, key: string) => {
    const path = key.split('-');
    let node;
    while (path.length) {
      const list: any = node ? node.children : nodes;
      node = list[parseInt(path[0], 10)];
      path.shift();
    }
    return node;
  };

  const onEditorValueChange = (props: any, value: string) => {
    const newNodes = JSON.parse(JSON.stringify(data));
    const editedNode = findNodeByKey(newNodes, props.node.key);
    editedNode.data[props.field] = value;
    setData(newNodes);
  };
  const inputTextEditor = (props: any, field: string) => {
    return (
      <Input
        type="text"
        value={props.node.data[field]}
        onChange={(e: any) => onEditorValueChange(props, (e.target as HTMLInputElement).value)}
      />
    );
  };
  const sizeEditor = (props: any) => {
    return inputTextEditor(props, 'size');
  };
  const typeEditor = (props: any) => {
    return inputTextEditor(props, 'type');
  };
  // const requiredValidator = (props: any) => {
  // 	const value = props.node.data[props.field];
  // 	return value && value.length > 0;
  // };
  return (
    <DataTree value={data}>
      <Column field="name" header="Name" expander style={{ height: '3.5em' }}></Column>
      <Column
        field="size"
        header="Size"
        editor={sizeEditor}
        // editorValidator={requiredValidator}
        style={{ height: '3.5em' }}
      ></Column>
      <Column field="type" header="Type" editor={typeEditor} style={{ height: '3.5em' }}></Column>
    </DataTree>
  );
};

export const Edit = () => {
  return <EditDemo value={folderStructureData} />;
};

export const Bmcd = () => {
  const [nodes, setNodes] = useState<BMCDParent[]>(dataBMCD);
  const [selectedNodeKeys, setSelectedNodeKeys] = useState<any>([]);
  const [expandedNodeKeys, setExpandedNodeKeys] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    expandAll();
    // We want the nodes to update since we might do changes on "countColumnBody"
    setNodes([...nodes]);
  }, []);

  const expandAll = () => {
    const expandedNodes: { [key: string]: boolean } = {};
    nodes.forEach((node) => {
      if (node.children && node.children.length > 0) expandedNodes[node.key] = true;
    });
    setExpandedNodeKeys(expandedNodes);
  };

  const contractAll = () => {
    setExpandedNodeKeys({});
  };

  const contractNode = (nodeKey) => {
    const expandedKeys = { ...expandedNodeKeys };
    delete expandedKeys[nodeKey];
    setExpandedNodeKeys(expandedKeys);
  };

  const expandNode = (nodeKey) => {
    setExpandedNodeKeys({ ...expandedNodeKeys, [nodeKey]: true });
  };

  const selectionChange = (value) => {
    const updateSelection = { ...value };
    const updatedNodes = [...nodes];
    const data = asyncDataBMCD; // Request to BackEnd

    // After data is fetched
    updatedNodes.forEach((node) => {
      if (value[node.key]) {
        node.data = { ...node.data, ...data[node.key] };
        isNodeSelectable(node) || delete updateSelection[node.key];
      }
      if (node.children && node.children.length > 0) {
        node.children.forEach((childNode) => {
          if (value[childNode.key]) {
            childNode.data = { ...childNode.data, ...data[childNode.key] };
            isNodeSelectable(childNode) || delete updateSelection[childNode.key];
          }
        });
      }
    });

    setSelectedNodeKeys(value);
  };

  /**
   * Updates node "selectable" prop and returns "selectable" state
   * @param {BMCDParent} node
   * @returns {boolean} selectable state
   */
  const isNodeSelectable = (node) => {
    // Node shouldn't be selectable if count === 0
    if (node.data.count === 0) {
      const expandedKeys = { ...expandedNodeKeys };
      delete expandedKeys[node.key];
      setExpandedNodeKeys(expandedKeys);
      node.selectable = false;
    } else {
      node.selectable = true;
    }
    return node.selectable;
  };

  const isTableFullyExpanded = () => {
    const expandableNodes: string[] = [];
    nodes.forEach((node) => {
      if (node.children && node.children.length > 0) expandableNodes.push(node.key);
    });
    const isFullExpanded = expandableNodes.length === Object.keys(expandedNodeKeys).length;
    return isFullExpanded;
  };

  const addressHeader = () => {
    return (
      <div className="d-flex align-items-center">
        <p className="mr-s">Address</p>
        <Button
          theme="toggle"
          size="mini"
          endEnhancer={isTableFullyExpanded() ? <KeyboardArrowDown size="small" /> : <ChevronRight size="small" />}
          onClick={() => (isTableFullyExpanded() ? contractAll() : expandAll())}
          aria-label={isTableFullyExpanded() ? 'contract all nodes' : 'expand all nodes'}
          style={{ width: '22px', minWidth: '22px' }}
        />
      </div>
    );
  };
  const nameColumnBody = (node: BMCDParent) => {
    let template: ReactNode;
    if (node?.children) {
      template = (
        <div className="d-flex align-items-center">
          <p className="mr-s">
            {node.data.name}
            <span> - ID: {node.data.nameId}</span>
          </p>
          {node?.data?.email && (
            <Email style={{ cursor: 'pointer' }} size="small" onClick={() => alert(node.data.email)} />
          )}
        </div>
      );
    } else {
      template = null;
    }

    return template;
  };

  const addressColumnBody = (node: BMCDParent) => {
    let template: ReactNode;
    if (node?.children && node.children.length > 0) {
      template = (
        <div
          className="d-flex align-items-center"
          style={{ cursor: 'pointer', color: 'var(--epods--color-link-text)' }}
          onClick={() => (expandedNodeKeys[node.key] ? contractNode(node.key) : expandNode(node.key))}
        >
          <b> {node?.children?.length} </b>
          {expandedNodeKeys[node.key] ? <KeyboardArrowDown /> : <ChevronRight />}
        </div>
      );
    } else {
      template = (
        <div>
          <p>
            {node.data.address}
            <span> - ID: {node.data.addressId}</span>
          </p>
        </div>
      );
    }

    return template;
  };

  const roleColumnBody = (node: BMCDParent) => {
    let template: ReactNode;
    if (node?.data?.role && typeof node.data.role !== 'string') {
      const role: string[] = node.data.role;
      template = (
        <div className="w-fitcontent">
          {role.length <= 3 ? (
            <p>{role.join(', ')}</p>
          ) : (
            <Tooltip content={role.join(', ')} placement="top">
              <p>{`${role.slice(0, 3).join(', ')} ...`} </p>
            </Tooltip>
          )}
        </div>
      );
    } else {
      template = (
        <div>
          <p>{node.data.role}</p>
        </div>
      );
    }

    return template;
  };

  const countColumnBody = (node: BMCDParent) => {
    // By default we have " - " when we don't know what COUNT of the element

    let template: ReactNode = node?.children ? '' : '-';

    const canBeAssociated = !node?.children && canRollBeAssociated(node.data.role as string);
    // Check for role can never be associated to a case
    if (!node.children && !canBeAssociated) {
      // If the node can't be associated to a case (known prior to BackEnd call)
      // We want the show a 0 count and remove the checkbox
      node.data.count = 0;
      node.selectable = false;
      template = <p style={{ color: 'var(--epods--color-red-900)' }}>{node.data?.count}</p>;
    } else if (selectedNodeKeys[node.key]) {
      template = (
        <p style={{ color: node.data?.count === 0 ? 'var(--epods--color-red-900)' : '' }}>{node.data?.count}</p>
      );
    }

    return template;
  };

  const canRollBeAssociated = (role: string) => {
    // Example of rolls known to not be able to associate
    const noAssociationRoles = ['Postal Address'];
    return !noAssociationRoles.includes(role);
  };

  return (
    <>
      <DataTree
        value={nodes}
        expandedKeys={expandedNodeKeys}
        selectionMode="checkbox"
        size="compact"
        selectionKeys={selectedNodeKeys}
        onSelectionChange={(e) => selectionChange(e.value)}
        onToggle={(e) => setExpandedNodeKeys(e.value)}
        resizableColumns
        columnResizeMode="fit"
      >
        <Column field="app" header="App" expander style={{ width: '100px' }} />
        <Column field="count" header="" style={{ width: '50px' }} body={countColumnBody} />
        <Column field="name" header="Name" body={nameColumnBody} />
        <Column field="address" header={addressHeader()} body={addressColumnBody} />
        <Column field="role" header="Role" body={roleColumnBody} />
      </DataTree>
    </>
  );
};

export const SelectAll = () => {
  const [nodes, setNodes] = useState(folderStructureData);
  const [selectedNodeKeys, setSelectedNodeKeys] = useState<any>({});
  let auxSelect = {};

  const selectAllNodes = () => {
    auxSelect = {};
    nodes.forEach((node) => recursiveSelection(node));
    setSelectedNodeKeys(auxSelect);
  };

  const unselectAllNodes = () => setSelectedNodeKeys([]);

  const recursiveSelection = (node) => {
    auxSelect[node.key] = {
      checked: true,
      partialChecked: false,
    };

    if (node.children) {
      node.children.forEach((child) => {
        recursiveSelection(child);
      });
    }
  };
  return (
    <>
      <div className="mb-m">
        <Button onClick={selectAllNodes} className="mr-m">
          Select All
        </Button>
        <Button onClick={unselectAllNodes}>Unselect All</Button>
      </div>

      <DataTree
        selectionMode="checkbox"
        value={nodes}
        selectionKeys={selectedNodeKeys}
        onSelectionChange={(e) => setSelectedNodeKeys(e.value)}
      >
        <Column field="name" header="Name" expander></Column>
        <Column field="size" header="Size"></Column>
        <Column field="type" header="Type"></Column>
      </DataTree>
    </>
  );
};
