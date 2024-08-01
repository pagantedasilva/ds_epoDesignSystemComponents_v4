import React from 'react';
import { styled } from 'styletron-react';
import { TButton } from '@epo/epods-react-components/lib/Components/Button';
import { ButtonGroup } from '@epo/epods-react-components/lib/Components/Button-group';
import { HistoryActions } from '../types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

const LIST = 'list';
const GRID = 'grid';

function ActionBar({
  className,
  onChange,
  mode,
  onSortOrder,
  onToggle,
  sortOrderDirection,
  isHistoryExpanded,
  hideMultipleViews,
}: HistoryActions) {
  const defaultModeOption = mode === GRID ? 1 : 0;
  const defaultSortOption = sortOrderDirection === 'desc' ? 0 : 1;

  const [selectedMode, setSelectedMode] = React.useState<number>(defaultModeOption);
  const [selectedSort, setSelectedSort] = React.useState<number>(defaultSortOption);

  return (
    <div className={className}>
      {!hideMultipleViews && (
        <ButtonGroup
          theme="toggle"
          className="mr-m"
          onClick={(_, selected) => {
            // onClick is fired twice, second time being undefined
            if (typeof selected === 'number') {
              const selectedOption = selected === 0 ? LIST : GRID;

              onChange(selectedOption);
              setSelectedMode(selected);
            }
          }}
          selected={selectedMode}
        >
          <TButton
            iconBefore="list"
            data-qa="display-list"
            aria-label="Display list"
            tooltip={{
              content: 'Display list',
              placement: 'bottom',
              ignoreBoundary: true,
            }}
          ></TButton>
          <TButton
            iconBefore="grid_on"
            data-qa="display-grid"
            aria-label="Display grid"
            tooltip={{
              content: 'Display grid',
              placement: 'bottom',
              ignoreBoundary: true,
            }}
          ></TButton>
        </ButtonGroup>
      )}

      <ButtonGroup
        theme="toggle"
        className="mr-m"
        onClick={(_, selected) => {
          // onClick is fired twice, second time being undefined
          if (typeof selected === 'number') {
            const selectedOption = selected === 0 ? 'desc' : 'asc';

            onSortOrder(selectedOption);
            setSelectedSort(selected);
          }
        }}
        selected={selectedSort}
      >
        <TButton
          iconBefore="sort"
          aria-label="Sort Ascending"
          data-qa="sort-asc"
          tooltip={{
            content: 'Oldest first',
            placement: 'bottom',
            ignoreBoundary: true,
          }}
        ></TButton>
        <TButton
          iconBefore="sort_down"
          data-qa="sort-desc"
          aria-label="Sort Descending"
          tooltip={{
            content: 'Most recent first',
            placement: 'bottom',
            ignoreBoundary: true,
          }}
        ></TButton>
      </ButtonGroup>

      <TButton
        theme="toggle"
        aria-label="Toggle previous actions"
        data-qa="history-toggle"
        onClick={onToggle}
        tooltip={{
          content: 'Toggle screen',
          placement: 'bottom',
          ignoreBoundary: true,
        }}
        isSelected={isHistoryExpanded}
        startEnhancer={isHistoryExpanded ? <MIcon icon="collapsed" /> : <MIcon icon="expand" />}
      />
    </div>
  );
}

export default styled(ActionBar, {
  display: 'flex',
  marginLeft: 'auto',
  alignItems: 'center',

  '& > *': {
    marginLeft: '4px',
  },
});
