import React, { useState } from 'react';
import { Badge, Button, Column, DataTable, Dropdown, Tag } from '../../index';

const dataTable = [
  { app: 'Management', language: 'Cobol', month: 'January', task: 'Task1' },
  { app: 'Insurance', language: 'Perl', month: 'February', task: 'Task2' },
  { app: 'Management', language: 'Java', month: 'January', task: 'Task3' },
  { app: 'Insurance', language: 'Cobol', month: 'July', task: 'Task2' },
];

const displaySelection = (data: any) => {
  if (!data || data.length === 0) {
    return (
      <div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
        <div>No Selection</div>
        <div>
          <Button theme="secondary" iconBefore="settings" aria-label="Settings Button" />
        </div>
      </div>
    );
  } else {
    return (
      <div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
        <div>
          Selected {data.length} of {dataTable.length} task
        </div>
        <div>
          <Button theme="secondary" iconBefore="settings" aria-label="Settings Button" />
        </div>
      </div>
    );
  }
};

const SearchNavigation = () => {
  const [app, setApp] = useState<any>([]);
  const [month, setMonth] = useState<any>([]);
  const [language, setLanguage] = useState<any>([]);
  const [task, setTask] = useState<any>([]);
  const [isExpanded, setExpanded] = useState(true);
  const [usersSelected, setUsers] = useState([]);
  const [filters, setFilters] = useState<any>([]);
  const [lastFilter, setLastFilter] = useState<any>('');

  const handleClear = () => {
    setFilters([]);
    setLastFilter('');
  };
  return (
    <div>
      <div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
        <div>
          <h4>Select Filters</h4>
        </div>
        <div>
          <Button
            theme="secondary"
            iconBefore="filter_list"
            onClick={() => setExpanded(!isExpanded)}
            aria-label="Filter List Button"
          />
          <Badge theme="green">{filters.length}</Badge>
        </div>
      </div>
      <div className="epo-flex epo-flex-wrap epo-flex-justify-start">
        <div style={{ width: '200px', padding: '10px' }}>
          <Dropdown
            preset={'select'}
            placeholder="App type..."
            options={[
              { label: 'Management', id: 'management' },
              { label: 'Insurance', id: 'insurance' },
            ]}
            value={app}
            onChange={({ value }: any) => {
              let exist = false;
              filters.map((item: any) => (item.id == value[0].id ? (exist = true) : null));
              if (!exist) {
                setApp((app: any) => [...app, value[0]]);
                setFilters((filters: any) => [...filters, value[0]]);
                setLastFilter(value[0].label);
              }
            }}
          />
        </div>
        <div style={{ width: '200px', padding: '10px' }}>
          <Dropdown
            preset={'select'}
            options={[
              { label: 'Cobol', id: 'cobol' },
              { label: 'Perl', id: 'perl' },
              { label: 'Java', id: 'java' },
            ]}
            value={language}
            onChange={({ value }: any) => {
              let exist = false;
              filters.map((item: any) => (item.id == value[0].id ? (exist = true) : null));
              if (!exist) {
                setLanguage((language: any) => [...language, value[0]]);
                setFilters((filters: any) => [...filters, value[0]]);
                setLastFilter(value[0].label);
              }
            }}
          />
        </div>
        <div style={{ width: '200px', padding: '10px' }}>
          <Dropdown
            preset={'select'}
            options={[
              { label: 'January', id: 'january' },
              { label: 'February', id: 'february' },
              { label: 'July', id: 'july' },
            ]}
            value={month}
            onChange={({ value }: any) => {
              let exist = false;
              filters.map((item: any) => (item.id == value[0].id ? (exist = true) : null));
              if (!exist) {
                setMonth((month: any) => [...month, value[0]]);
                setFilters((filters: any) => [...filters, value[0]]);
                setLastFilter(value[0].label);
              }
            }}
          />
        </div>
        <div style={{ width: '200px', padding: '10px' }}>
          <Dropdown
            preset={'select'}
            options={[
              { label: 'Task 1', id: 't1' },
              { label: 'Task 2', id: 't2' },
              { label: 'Task 3', id: 't3' },
            ]}
            value={task}
            onChange={({ value }: any) => {
              let exist = false;
              filters.map((item: any) => (item.id == value[0].id ? (exist = true) : null));
              if (!exist) {
                setTask((task: any) => [...task, value[0]]);
                setFilters((filters: any) => [...filters, value[0]]);
                setLastFilter(value[0].label);
              }
            }}
          />
        </div>
      </div>
      <hr />
      <div className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center">
        <div
          className="epo-flex epo-flex-justify-between epo-flex-align-center epo-flex-align-items-center"
          style={{ padding: '10px' }}
        >
          {filters.map((item: any) => (
            <Tag key={item.id} variant="solid" kind="positive">
              {item.label}
            </Tag>
          ))}
        </div>
        <div>
          <Button theme="secondary" onClick={handleClear}>
            Clear
          </Button>
        </div>
      </div>
      <div>
        <DataTable
          value={dataTable}
          header={displaySelection(usersSelected)}
          selection={usersSelected}
          globalFilter={lastFilter}
          onSelectionChange={(e: any) => setUsers(e.value)}
        >
          <Column selectionMode="multiple" style={{ width: '3em' }} />
          <Column field="app" header="App" />
          <Column field="language" header="Language" />
          <Column field="month" header="Month" />
          <Column field="task" header="Task" />
        </DataTable>
      </div>
    </div>
  );
};

export default SearchNavigation;
