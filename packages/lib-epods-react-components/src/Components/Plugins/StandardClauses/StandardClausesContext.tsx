import DOMPurify from 'dompurify';
import React, { useMemo, useState } from 'react';
import meta from '../../../meta-data.json';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { DialogFooter } from '../../Dialog';
import { Input } from '../../Input';
import { StatefulPanel } from '../../Panel';
import { RadioGroup } from '../../Radio-group';
import { mimicTextArea } from './styles';
import { StandardClauseItems, StandardClausesContentProps } from './types';
import { useClauseSearch } from './useClauseSearch';

export const StandardClausesContent = ({
  handleClose,
  handleSave,
  standardCausesData,
}: StandardClausesContentProps) => {
  const [value, setValue] = useState('');

  const [selected, setSelected] = useState<StandardClauseItems>();
  const { searchText, filteredClauses, handleSearch } = useClauseSearch(standardCausesData);
  const [css] = useStyletron();

  const sanitizedText = useMemo(
    () => DOMPurify.sanitize(selected?.description || '', { USE_PROFILES: { html: true } }),
    [selected?.description]
  );

  const handleSaveText = () => {
    handleSave(sanitizedText, selected);
  };

  const radioHandler = (e, index) => {
    const selectedClause = filteredClauses[index].clauses.filter((clause) => clause.id === e.target.value)[0];
    setSelected(selectedClause);
    setValue(e.target.value);
  };

  return (
    <div id="standard-clause-parent" data-testid="epods-standard-clauses-context" className="h-100">
      <div className="d-flex flex-column h-100">
        <div className="pb-m">
          <Input
            id="standard-clause-search-input"
            aria-label="Search standard clauses"
            placeholder={'Search standard clauses'}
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
            'pb-l pt-xs px-xs ' +
            css({
              overflow: 'auto',
            })
          }
          data-testid="epods-sc-accordion"
        >
          {filteredClauses.map((item, index) => {
            return (
              <div key={item.name}>
                <StatefulPanel
                  hideSeparator
                  hideBorderRight
                  hideBorderLeft
                  hideBorderTop
                  hideShadow
                  hideHorizontalSpacing
                  title={item.name}
                >
                  <RadioGroup
                    name="radio-g"
                    value={value}
                    onChange={(e) => radioHandler(e, index)}
                    className={css({ padding: 'var(--epods--space-inset-squish-s)' })}
                    items={item.clauses.map((row) => {
                      return {
                        id: row.id,
                        value: row.id,
                        label: row.title,
                        className: 'pt-xs pb-xs',
                      };
                    })}
                  />
                </StatefulPanel>
              </div>
            );
          })}
        </div>
        <div
          data-epo={`epo-textarea-${meta.version}`}
          style={mimicTextArea}
          dangerouslySetInnerHTML={{
            __html: sanitizedText,
          }}
        ></div>
        <DialogFooter id="standard-clause-dialog">
          <div>
            <Button className="mr-s" onClick={handleClose} theme="secondary">
              {'Cancel'}
            </Button>
            <Button id="standard-clause-insertBtn" onClick={handleSaveText} disabled={!selected}>
              {'Insert'}
            </Button>
          </div>
        </DialogFooter>
      </div>
    </div>
  );
};
