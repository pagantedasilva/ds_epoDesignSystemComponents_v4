import React from 'react';
import { styled } from 'styletron-react';
import { TButton } from '@epo/epods-react-components/lib/Components/Button';
import { ButtonGroup } from '@epo/epods-react-components/lib/Components/Button-group';
import { HistoryHeaderActions } from '../types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

function ActionBar({
  className,
  onSortOrder,
  onToggle,
  sortOrderDirection,
  expandCollapseState,
  isHistoryExpanded,
  onExpandCollapseAll,
  onExpandCollapseState,
  resetExpandCollapse,
  isLoading,
}: HistoryHeaderActions) {
  const defaultSortOption = sortOrderDirection === 'asc' ? 0 : 1;
  const defaultExpandOption = expandCollapseState === undefined ? 1 : expandCollapseState === 'expand' ? 0 : 1;

  const [selectedSort, setSelectedSort] = React.useState<number>(defaultSortOption);
  const [selectedExpandedState, setSelectedExpandedState] = React.useState<number | undefined>(defaultExpandOption);

  React.useEffect(() => {
    setSelectedExpandedState(defaultExpandOption);
  }, [resetExpandCollapse]);

  const onToggleWindow = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onToggle();
  };

  return (
    <div className={className}>
      <ButtonGroup
        theme="toggle"
        className="mr-m"
        onClick={(_, selected) => {
          _.stopPropagation();

          if (typeof selected === 'number') {
            setSelectedExpandedState(selected);

            const isExpand = selected === 0;
            if (onExpandCollapseState) {
              onExpandCollapseState(isExpand ? 'expand' : 'collapse');
            }

            onExpandCollapseAll?.(isExpand);
          }
        }}
        selected={selectedExpandedState}
      >
        <TButton
          iconBefore="arrow_split"
          aria-label="Expand"
          data-qa="expand"
          disabled={isLoading}
          tooltip={{
            content: 'Expand all',
            placement: 'bottom',
            ignoreBoundary: true,
            children: null,
          }}
        ></TButton>
        <TButton
          iconBefore="arrow_join"
          data-qa="collapse"
          aria-label="Collapse"
          disabled={isLoading}
          tooltip={{
            content: 'Collapse to default',
            children: 'Collapse to default',
            placement: 'bottom',
            ignoreBoundary: true,
          }}
        ></TButton>
      </ButtonGroup>

      <ButtonGroup
        theme="toggle"
        className="mr-m"
        disabled={isLoading}
        onClick={(_, selected) => {
          _.stopPropagation();

          // onClick is fired twice, second time being undefined
          if (typeof selected === 'number') {
            const selectedOption = selected === 0 ? 'asc' : 'desc';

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
          disabled={isLoading}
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
          disabled={isLoading}
          tooltip={{
            content: 'Most recent first',
            placement: 'bottom',
            ignoreBoundary: true,
          }}
        ></TButton>
      </ButtonGroup>

      <TButton
        theme="toggle"
        aria-label="Toggle previous activities"
        data-qa="history-toggle"
        onClick={onToggleWindow}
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
