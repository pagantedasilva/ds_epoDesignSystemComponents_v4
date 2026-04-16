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
import { CopyButtonProps, IDummyProps, TCopiedValueLocation } from './types';
import { validPhases, isPhaseValid, phaseChar, procedureTypes, validProcedureTypes, shouldDisplayPhase } from './utils';
import { CopyButton } from './components/CopyButton';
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
    onCopyCallback,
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

  const callCallbacksProp = (value: unknown, copiedValueLocation: TCopiedValueLocation, repeat: boolean = false) => {
    if (typeof onCopyCallback === 'function') {
      onCopyCallback({ value, location: copiedValueLocation });
    }

    const specificCallbacks = {
      applicationNumber: applicationNumberCopyCallback,
      dossierNumber: dossierNumberCopyCallback,
      publicationNumber: publicationNumberCopyCallback,
    };

    const specificCallback = specificCallbacks[copiedValueLocation];
    if (typeof specificCallback === 'function') {
      specificCallback(value);
    }
  };

  const writeToClipboard = async (
    value: string,
    copiedValueLocation: TCopiedValueLocation,
    repeat: boolean = false
  ) => {
    if (!value) return;

    try {
      const formatCallbacks = {
        applicationNumber: formatApplicationNumberBeforeCopyCallback,
        dossierNumber: formatDossierNumberBeforeCopyCallback,
        publicationNumber: formatPublicationNumberBeforeCopyCallback,
      };

      const formatCallback = formatCallbacks[copiedValueLocation];
      const formattedValue = typeof formatCallback === 'function' ? formatCallback(value) : value;

      await navigator.clipboard.writeText(formattedValue);
      callCallbacksProp(value, copiedValueLocation, repeat);
    } catch (error) {
      callCallbacksProp(error, copiedValueLocation, repeat);
    }
  };

  const handleOnKeyUp = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    value: string,
    copiedValueLocation: TCopiedValueLocation
  ) => {
    if ([' ', 'Enter'].includes(event.key)) {
      event.preventDefault();
      writeToClipboard(value, copiedValueLocation, event.repeat);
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

  const linesClassName = css(applicationNumberDossierLines(procedureCode));

  const copyButtonConfigs: Record<TCopiedValueLocation, Omit<CopyButtonProps, 'value' | 'onCopy' | 'onKeyUp'>> = {
    applicationNumber: {
      tooltipText: 'Click to copy the number',
      tooltipPlacement: 'top',
      buttonClassName: css(applicationProcedureStyle(procedureCode, size, isPhaseDisplayed, language)),
      testId: 'epo-code-application-number',
      dataEpo: `epo-code-application-number-${meta.version}`,
    },
    dossierNumber: {
      tooltipText: 'Click to copy the dossier number',
      tooltipPlacement: 'bottom',
      buttonClassName: css(applicationNumberDossierNumber(size)),
      testId: 'epo-file-number-input',
      dataEpo: `epo-file-number-input-${meta.version}`,
      withLines: true,
      linesClassName,
      extraProps: restDossierNumberProps,
    },
    publicationNumber: {
      tooltipText: 'Click to copy the publication number',
      tooltipPlacement: 'bottom',
      buttonClassName: css(applicationNumberPublicationNumber(size)),
      testId: 'epo-publication-number',
      dataEpo: `epo-publication-number-${meta.version}`,
      withLines: true,
      linesClassName,
      extraProps: restPublicationNumberProps,
    },
  };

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
          <CopyButton
            value={labelApplicationNumber}
            onKeyUp={(e) => handleOnKeyUp(e, labelApplicationNumber, APPLICATION_NUMBER_TAG)}
            {...copyButtonConfigs.applicationNumber}
          />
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
        <CopyButton
          value={dossierNumber}
          onCopy={() => writeToClipboard(dossierNumber, DOSSIER_NUMBER_TAG)}
          onKeyUp={(e) => handleOnKeyUp(e, dossierNumber, DOSSIER_NUMBER_TAG)}
          {...copyButtonConfigs.dossierNumber}
        />
      )}
      {publicationNumber && (
        <CopyButton
          value={publicationNumber}
          onCopy={() => writeToClipboard(publicationNumber, PUBLICATION_NUMBER_TAG)}
          onKeyUp={(e) => handleOnKeyUp(e, publicationNumber, PUBLICATION_NUMBER_TAG)}
          {...copyButtonConfigs.publicationNumber}
        />
      )}
    </div>
  );
}

export const View = React.memo(ViewLocal);
