import DOMPurify from 'dompurify';
import React, { useMemo, useState, useEffect } from 'react';
import meta from '../../../meta-data.json';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { DialogFooter } from '../../Dialog';
import { Input } from '../../Input';
import { Panel } from '../../Panel';
import { mimicTextArea } from '../StandardClauses/styles';
import { StandardClauseItems } from '../StandardClauses/types';
import { useClauseSearch, DEFAULT_MIN_SEARCH_LENGTH } from '../StandardClauses/useClauseSearch';
import { StandardClausesContentPropsNext } from './types';

export const StandardClausesContent = ({
  handleClose,
  handleSave,
  standardCauses,
  minSearchLength = DEFAULT_MIN_SEARCH_LENGTH,
}: StandardClausesContentPropsNext) => {
  const CLAUSES_SEPARATOR = '</br></br>'; // Double to add a line between clauses
  const CLAUSE_PLACEHOLDER = 'Select standard clauses from list';

  const [text, setText] = useState<string>('');
  const [selected, setSelected] = useState<StandardClauseItems[]>([]);
  const [checkedClauses, setCheckedClauses] = useState<{ [key: string]: string }>({});
  const { searchText, filteredClauses, handleSearch } = useClauseSearch(standardCauses, minSearchLength);
  const [css] = useStyletron();

  const [expandedPanels, setExpandedPanels] = useState<{ [key: string]: boolean }>({});
  const [isExpanded, setIsExpanded] = useState(false);

  const sanitizedText = useMemo(() => DOMPurify.sanitize(text || '', { USE_PROFILES: { html: true } }), [text]);

  useEffect(() => {
    if (searchText.length >= minSearchLength) {
      setIsExpanded(true);
    } else if (searchText.length === 0) {
      setExpandedPanels({});
      setIsExpanded(false);
    } else {
      setIsExpanded(false);
    }
  }, [searchText]);

  const handleSaveText = () => {
    handleSave(sanitizedText, selected);
    setCheckedClauses({});
    setText('');
    setSelected([]);
  };

  const handleCheckedClause = (e, index) => {
    const { name: id, value, checked } = e.target;
    setCheckedClauses((prev) => {
      const updated = {
        ...prev,
        [id]: prev[id] ? '' : value,
      };
      setText(
        Object.values(updated)
          .filter((val) => val !== '') // Removing "" values to prevent joining empty strings (Deleted keys)
          .join(CLAUSES_SEPARATOR)
      );
      return updated;
    });
    setSelected((prev) => {
      const selectedClause = filteredClauses[index].clauses.filter((clause) => clause.id === id)[0];
      if (checked) {
        return [...prev, selectedClause];
      }
      return prev?.filter((clause) => clause.id !== id);
    });
  };

  const handlePanelToggle = (panelName) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [panelName]: !prev[panelName],
    }));
  };

  return (
    <div data-testid="epods-standard-clauses-context" className="flex-grow-1">
      <div className={`d-flex flex-column pb-m2 pr-m2 pl-m2 ${css({ height: '100%' })}`}>
        <div className="pb-m">
          <Input
            id="standard-clause-search-input"
            aria-label="Search standard clauses"
            placeholder={'Search'}
            onChange={(e) => {
              handleSearch(e.target.value);
            }}
            tabIndex={0}
            value={searchText}
            iconBefore="search"
          />
        </div>
        <div
          className={
            'mb-m2 pt-xs px-xs ' +
            css({
              overflow: 'auto',
              height: 'var(--epods--standard-clauses-accordion-section-height)',
            })
          }
          data-testid="epods-sc-accordion"
        >
          {filteredClauses.map((item, index) => {
            const isPanelExpanded = expandedPanels[item.name] ?? isExpanded;

            return (
              <div key={item.name}>
                <Panel
                  expanded={isPanelExpanded}
                  onClick={() => handlePanelToggle(item.name)}
                  hideSeparator
                  hideBorderRight
                  hideBorderLeft
                  hideBorderTop
                  hideShadow
                  hideHorizontalSpacing
                  title={item.name}
                >
                  {item.clauses.map((clause: StandardClauseItems) => {
                    return (
                      <React.Fragment key={clause.id}>
                        <Checkbox
                          name={clause.id}
                          value={clause.description}
                          checked={!!checkedClauses[clause.id]}
                          className={css({ padding: 'var(--epods--space-inset-squish-s)' })}
                          onChange={(e) => {
                            handleCheckedClause(e, index);
                          }}
                        >
                          {clause.title}
                        </Checkbox>
                      </React.Fragment>
                    );
                  })}
                </Panel>
              </div>
            );
          })}
        </div>
        <div
          data-epo={`epo-textarea-${meta.version}`}
          className={css({ ...mimicTextArea, height: 'var(--epods--standard-clauses-textarea-section-height)' })}
          dangerouslySetInnerHTML={{
            __html: sanitizedText || CLAUSE_PLACEHOLDER,
          }}
        ></div>
        <DialogFooter id="standard-clause-dialog">
          <div className="w-100 d-flex justify-content-between">
            <Button className="mr-s" onClick={handleClose} theme="tertiary">
              Close
            </Button>
            <div>
              <Button className="mr-s" onClick={handleSaveText} theme="secondary" disabled={!text}>
                Insert
              </Button>
              <Button
                id="standard-clause-insertBtn"
                onClick={() => {
                  handleSaveText();
                  handleClose();
                }}
                disabled={!text}
              >
                Insert and close
              </Button>
            </div>
          </div>
        </DialogFooter>
      </div>
    </div>
  );
};
