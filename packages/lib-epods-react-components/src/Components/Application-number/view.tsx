import React from 'react';
import { useStyletron } from '../../Themes';
import {
  applicationPhaseStyle,
  applicationLanguageStyle,
  applicationProcedureStyle,
  applicationNumberDossierLines,
  applicationNumberDossierNumber,
  getPhaseDetails,
  cssApplicationNumberContainer,
  applicationNumberPublicationNumber,
} from './styles';
import { IDummyProps, TCopiedValueLocation } from './types';
import { StatefulTooltip as Tooltip } from '../Tooltip';
import { validPhases, isPhaseValid, phaseChar, procedureTypes, validProcedureTypes, shouldDisplayPhase } from './utils';
import meta from '../../meta-data.json';

function ViewLocal(props: IDummyProps) {
  const {
    phase = '',
    language = 'EN',
    contextMenu,
    number,
    dossierNumber,
    publicationNumber,
    procedureType = 'ns_default',
    size = 'default',
    applicationNumberCopyCallback,
    dossierNumberCopyCallback,
    publicationNumberCopyCallback,
    formatApplicationNumberBeforeCopyCallback,
    formatDossierNumberBeforeCopyCallback,
    formatPublicationNumberBeforeCopyCallback,
    phaseProps = {},
    dossierNumberProps = {},
    publicationNumberProps = {},
    languageProps = {},
  } = props;
  const {
    className: appNumberClassName,
    onClick: onClickAppNumber,
    onKeyDown: onKeyDownAppNumber,
    ...restPhaseProps
  } = phaseProps;
  const {
    className: dossierClassNames,
    onClick: onClickDossier,
    onKeyDown: onKeyDownDossier,
    ...restDossierNumberProps
  } = dossierNumberProps;
  const {
    className: publicationClassNames,
    onClick: onClickPublication,
    onKeyDown: onKeyDownPublication,
    ...restPublicationNumberProps
  } = publicationNumberProps;
  const {
    className: languageClassName,
    onClick: onClickLanguage,
    onKeyDown: onKeyDownLanguage,
    fullname,
    ...restLanguageProps
  } = languageProps;

  const ref = React.useRef<HTMLDivElement | null>(null);
  const [css]: any = useStyletron();

  const APPLICATION_NUMBER_TAG = 'applicationNumber';
  const DOSSIER_NUMBER_TAG = 'dossierNumber';
  const PUBLICATION_NUMBER_TAG = 'publicationNumber';

  const callCallbacksProp = (value: string | unknown, copiedValueLocation: TCopiedValueLocation) => {
    if (applicationNumberCopyCallback && copiedValueLocation === APPLICATION_NUMBER_TAG) {
      applicationNumberCopyCallback(value);
    }

    if (dossierNumberCopyCallback && copiedValueLocation === DOSSIER_NUMBER_TAG) {
      dossierNumberCopyCallback(value);
    }

    if (publicationNumberCopyCallback && copiedValueLocation === PUBLICATION_NUMBER_TAG) {
      publicationNumberCopyCallback(value);
    }
  };

  const writeToClipboard = async (value: string, copiedValueLocation: TCopiedValueLocation) => {
    if (value) {
      try {
        let appNumberBeforeCoping = value;
        if (formatApplicationNumberBeforeCopyCallback && copiedValueLocation === APPLICATION_NUMBER_TAG) {
          appNumberBeforeCoping = formatApplicationNumberBeforeCopyCallback(value);
        }

        if (formatDossierNumberBeforeCopyCallback && copiedValueLocation === DOSSIER_NUMBER_TAG) {
          appNumberBeforeCoping = formatDossierNumberBeforeCopyCallback(value);
        }

        if (formatPublicationNumberBeforeCopyCallback && copiedValueLocation === PUBLICATION_NUMBER_TAG) {
          appNumberBeforeCoping = formatPublicationNumberBeforeCopyCallback(value);
        }

        await navigator.clipboard.writeText(appNumberBeforeCoping);
        callCallbacksProp(value, copiedValueLocation);
      } catch (error) {
        callCallbacksProp(error, copiedValueLocation);
      }
    }
  };

  const handleOnKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    value: string,
    copiedValueLocation: TCopiedValueLocation
  ) => {
    if ([' ', 'Enter'].includes(event.key)) {
      writeToClipboard(value, copiedValueLocation);
    }
  };

  /**
   * - we don't display the phase when it is not defined (e.g. phase is empty)
   * - phase !== 'undefined' is for batavia documentation
   */
  const isPhaseDisplayed = shouldDisplayPhase(phase);
  let phaseLabel = '';
  let phaseCssRules;
  const codePhase = isPhaseDisplayed ? phaseChar(phase) : '';

  // Phase might be defined with an unexpected phase
  if (isPhaseDisplayed && !isPhaseValid(phase)) {
    console.warn(
      "The phase value has an unexpected value. It accepts any value of 'search', 'examination', 'opposition', 'appeal', 'post grant'"
    );
  }

  if (isPhaseDisplayed) {
    phaseLabel = validPhases.includes(phase) ? getPhaseDetails(phase.toLowerCase()).label : '';
    const validPhase = validPhases.includes(phase) ? phase : 'default';
    phaseCssRules = css(applicationPhaseStyle(validPhase, size));
  }

  const validatedProcedure = validProcedureTypes.includes(procedureType.toUpperCase()) ? procedureType : 'ns_default';
  const procedureCode = procedureTypes[validatedProcedure.toUpperCase()].code || '';
  const limitedAppNumber = typeof number === 'string' ? number.substring(0, 24) : '';
  const labelApplicationNumber = `${limitedAppNumber}`;
  const titleAttributeLanguage = fullname ? { title: fullname } : {};

  return (
    <div
      data-epo={`epo-application-number-${meta.version}`}
      className={css({ display: 'inline-flex', flexDirection: 'column' })}
    >
      <div className="d-flex align-items-center">
        <div
          className={css(cssApplicationNumberContainer())}
          onClick={() => writeToClipboard(labelApplicationNumber, APPLICATION_NUMBER_TAG)}
        >
          {isPhaseDisplayed && (
            <abbr
              className={phaseCssRules}
              data-testid="epo-phase-application-number"
              data-epo={`epo-phase-application-number-${meta.version}`}
              {...restPhaseProps}
              title={phaseLabel}
            >
              {codePhase}
            </abbr>
          )}
          <Tooltip
            content="Click to copy the number"
            placement="top"
            overrides={{
              Body: {
                style: {
                  zIndex: 'var(--epods--zindex-tooltip) !important',
                },
              },
            }}
          >
            <button
              className={css(applicationProcedureStyle(procedureCode, size, isPhaseDisplayed, language))}
              onKeyDown={(event) => handleOnKeyDown(event, labelApplicationNumber, APPLICATION_NUMBER_TAG)}
              data-epo={`epo-code-application-number-${meta.version}`}
              data-testid="epo-code-application-number"
            >
              {labelApplicationNumber}
            </button>
          </Tooltip>
          {language && (
            <abbr
              className={css(applicationLanguageStyle(procedureCode, size))}
              data-epo={`epo-language-application-number-${meta.version}`}
              data-testid="epo-language-application-number"
              {...titleAttributeLanguage}
              {...restLanguageProps}
              title={fullname || language}
            >
              {language}
            </abbr>
          )}
        </div>
        <span ref={ref}></span>
        {contextMenu}
      </div>
      {dossierNumber && (
        <Tooltip
          content="Click to copy the dossier number"
          placement="bottom"
          overrides={{
            Body: {
              style: {
                zIndex: 'var(--epods--zindex-tooltip) !important',
              },
            },
          }}
        >
          <div className={css({ display: 'flex', position: 'relative' })}>
            <div className={css(applicationNumberDossierLines(procedureCode))}></div>
            <button
              className={css(applicationNumberDossierNumber(size))}
              onKeyDown={(event) => handleOnKeyDown(event, dossierNumber, DOSSIER_NUMBER_TAG)}
              data-epo={`epo-file-number-input-${meta.version}`}
              data-testid="epo-file-number-input"
              onClick={() => writeToClipboard(dossierNumber, DOSSIER_NUMBER_TAG)}
              {...restDossierNumberProps}
            >
              {dossierNumber}
            </button>
          </div>
        </Tooltip>
      )}
      {publicationNumber && (
        <Tooltip
          content="Click to copy the publication number"
          placement="bottom"
          overrides={{
            Body: {
              style: {
                zIndex: 'var(--epods--zindex-tooltip) !important',
              },
            },
          }}
        >
          <div className={css({ display: 'flex', position: 'relative' })}>
            <div className={css(applicationNumberDossierLines(procedureCode))}></div>
            <button
              className={css(applicationNumberPublicationNumber(size))}
              onKeyDown={(event) => handleOnKeyDown(event, publicationNumber, PUBLICATION_NUMBER_TAG)}
              data-epo={`epo-publication-number-${meta.version}`}
              data-testid="epo-publication-number"
              onClick={() => writeToClipboard(publicationNumber, PUBLICATION_NUMBER_TAG)}
              {...restPublicationNumberProps}
            >
              {publicationNumber}
            </button>
          </div>
        </Tooltip>
      )}
    </div>
  );
}

export const View = React.memo(ViewLocal);
