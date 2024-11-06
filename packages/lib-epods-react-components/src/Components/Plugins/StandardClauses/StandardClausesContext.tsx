import DOMPurify from 'dompurify';
import React, { useState } from 'react';
import meta from '../../../meta-data.json';
import { StyleObject, useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { DialogFooter } from '../../Dialog';
import { Input } from '../../Input';
import { StatefulPanel } from '../../Panel';
import { RadioGroup } from '../../Radio-group';
import { StandardClauseItems, StandardClausesContentProps } from './types';

export const StandardClausesContent = ({
  handleClose,
  handleSave,
  standardCausesData,
}: StandardClausesContentProps) => {
  const [value, setValue] = useState('');

  const [searchText, setSearchText] = useState<string>('');
  const [selected, setSelected] = useState<StandardClauseItems>();

  const [standardClauses, setStandardClauses] = useState(standardCausesData);
  const [css] = useStyletron();

  const handleSaveText = () => {
    handleSave(DOMPurify.sanitize(selected?.description || '', { USE_PROFILES: { html: true } }), selected);
  };

  const handleChangeSearchInput = (input: React.ChangeEvent<HTMLInputElement>) => {
    const subStr = input.target.value;

    setSearchText(input.target.value || '');

    if (!subStr.length) {
      setStandardClauses(standardCausesData);
      return;
    }

    const sc = standardCausesData.filter((item) => {
      const values = item.clauses.filter((row) => {
        return row.title.toLowerCase().includes(subStr.toLowerCase());
      });
      return !!values.length;
    });

    setStandardClauses([...sc]);
  };

  const radioHandler = (e, index) => {
    const selectedClause = standardClauses[index].clauses.filter((clause) => clause.id === e.target.value)[0];
    setSelected(selectedClause);
    setValue(e.target.value);
  };

  const mimicTextArea: StyleObject = {
    backgroundColor: 'var(--epods--textarea-background-color-readonly)',
    borderColor: 'var(--epods--textarea-border-color-readonly)',
    borderRadius: 'var(--epods--border-radius)',
    borderStyle: 'solid',
    borderWidth: 'var(--epods--textarea-border-width)',
    color: 'var(--epods--textarea-text-color-disabled)',
    flexGrow: 1,
    overflow: 'auto',
    padding: 'var(--epods--textarea-default-padding-horizontal) var(--epods--textarea-default-padding-vertical)',
  };

  return (
    <div data-testid="epods-standard-clauses-context" className="flex-grow-1">
      {/* Using "h-100" triggers a scrollbar to show on resize */}
      <div className={`d-flex flex-column pb-m2 pr-m2 pl-m2 ${css({ height: '100%' })}`}>
        <div className="pb-m">
          <Input
            id="standard-clause-search-input"
            aria-label="Search standard clauses"
            placeholder={'Search standard clauses'}
            onChange={handleChangeSearchInput}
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
              height: 'var(--epods--standard-clauses-accordion-section-height)',
            })
          }
          data-testid="epods-sc-accordion"
        >
          {standardClauses.map((item, index) => {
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
          className={css({ ...mimicTextArea, height: 'var(--epods--standard-clauses-textarea-section-height)' })}
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(selected?.description || '', { USE_PROFILES: { html: true } }),
          }}
        ></div>
        <DialogFooter id="standard-clause-dialog">
          <div className="w-100 d-flex justify-content-between">
            <Button className="mr-s" onClick={handleClose} theme="tertiary">
              {'Close'}
            </Button>
            <div>
              <Button className="mr-s" onClick={handleSaveText} theme="secondary">
                {'Insert clause'}
              </Button>
              <Button
                id="standard-clause-insertBtn"
                onClick={() => {
                  handleSaveText();
                  handleClose();
                }}
                disabled={!selected}
              >
                {'Insert clause and close'}
              </Button>
            </div>
          </div>
        </DialogFooter>
      </div>
    </div>
  );
};
