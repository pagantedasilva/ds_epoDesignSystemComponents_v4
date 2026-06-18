import React, { ReactNode, useEffect, useState } from 'react';
import { DataTree } from '..';
import { Column } from '../../Column';
import { BMCDParent, asyncDataBMCD, dataBMCD } from './exampleData';
import { KeyboardArrowDown } from '@epo/epods-svg-icons/lib/Icons/KeyboardArrowDown';
import { ChevronRight } from '@epo/epods-svg-icons/lib/Icons/ChevronRight';
import { Tooltip } from '../../Tooltip';
import { Button } from '../../Button';
import { Email } from '@epo/epods-svg-icons/lib/Icons/Email';
import { TreeTableSelectionKeysType } from 'primereact/treetable';

export default {
  title: 'Information/DataTree/Bmcd',
  component: DataTree,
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

  const contractNode = (nodeKey: string) => {
    const expandedKeys = { ...expandedNodeKeys };
    delete expandedKeys[nodeKey];
    setExpandedNodeKeys(expandedKeys);
  };

  const expandNode = (nodeKey: string) => {
    setExpandedNodeKeys({ ...expandedNodeKeys, [nodeKey]: true });
  };

  const selectionChange = (value: TreeTableSelectionKeysType) => {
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
  );
};
