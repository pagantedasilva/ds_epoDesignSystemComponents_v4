import { AppMetadata } from '../types';
import {
  createBmcdUrl,
  createDfrUrl,
  createFormalitiesUrl,
  createInboxUrl,
  createRoutedServiceUrl,
  createServiceUrl,
  createUrl,
  getDomainForEnv,
} from './urlPatterns';

export type AppId = (typeof EPO_APP_METADATA)[number]['id'];

/**
 * EPO applications
 */
export const EPO_APP_METADATA: AppMetadata[] = [
  {
    id: 'added_matter_check',
    label: 'Added Matter Check',
    icon: 'added_matter_check',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      const branch = env === 'prod' ? 'master' : 'develop';
      return args?.isRelativePath
        ? `/123check/123check-ui-${branch}/`
        : `${getDomainForEnv(env)}/123check/123check-ui-${branch}/`;
    }),
  },
  {
    id: 'ansera',
    label: 'Ansera',
    icon: 'ansera_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      // osa: /ansera/osa/, intg: /ansera/master/, prod: /ansera/app/
      const envPathMap = {
        prod: 'app',
        intg: 'master',
        osa: 'osa',
      };
      const envPath = envPathMap[env ?? 'prod'];
      const path = `/ansera/${envPath}/`;
      if (args?.isInternalPath || args?.isRelativePath) return path;

      return `${getDomainForEnv(env)}${path}`;
    }),
  },
  {
    id: 'canopee',
    label: 'Canopée',
    icon: 'donut_small',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      // intg & osa: /ansera/develop/canopee/#/, prod: /ansera/master/canopee/?mode=ansera/#
      if (env === 'prod') {
        const path = `/ansera/master/canopee/?mode=ansera/#`;
        if (args?.isInternalPath || args?.isRelativePath) return path;
        return `${getDomainForEnv(env)}${path}`;
      }
      const path = `/ansera/develop/canopee/#/`;
      if (args?.isInternalPath || args?.isRelativePath) return path;
      return `${getDomainForEnv(env)}${path}`;
    }),
  },
  {
    id: 'change_of_representation',
    label: 'Change of Representation',
    icon: 'BMCD_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => createBmcdUrl('change_of_representative', env, args)),
  },
  {
    id: 'ckt',
    label: 'CKT',
    icon: 'CKTLogo',
    iconSource: 'SVG',
    url: createUrl((env, args) => {
      return `https://ckt.internal.epo.org/`;
    }),
  },
  {
    id: 'clasma',
    label: 'CLASMA',
    icon: 'CLASMA_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      // only prod
      return `http://awm-service.internal.epo.org/#/`;
    }),
  },
  {
    id: 'classera',
    label: 'Classera',
    icon: 'classera_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      // only prod
      return `https://batavia.internal.epo.org/ansera/app/?app-mode=classification#/application/`;
    }),
  },
  {
    id: 'concept_manager',
    label: 'Concept Manager',
    icon: 'ConceptManagerLogo',
    iconSource: 'SVG',
    url: createUrl((env, args) => {
      // prod: /bss-sc/bss-search-concepts-ui-master/, osa: /bss-sc/bss-search-concepts-ui-osa/#/, intg: /bss-sc/bss-search-concepts-ui-intg/#/
      const envSuffix = env === 'prod' ? 'master' : env;
      const hashSuffix = env === 'prod' ? '' : '#/';
      const path = `/bss-sc/bss-search-concepts-ui-${envSuffix}/${hashSuffix}`;

      if (args?.isInternalPath || args?.isRelativePath) return path;
      return `${getDomainForEnv(env)}${path}`;
    }),
  },
  {
    id: 'create_form',
    label: 'Create Form',
    icon: 'description',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createServiceUrl('drafting-platform', 'on-demand-form-service-ui', env, args);
    }),
  },
  {
    id: 'dfr',
    label: 'Digital File Repository',
    icon: 'dfr',
    iconSource: 'ICON',
    url: createUrl((env, args) => createDfrUrl(env, args)),
  },
  {
    id: 'dossier_portfolio',
    label: 'Dossier Portfolio',
    icon: 'dossier_portfolio_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createInboxUrl('dossier-portfolio', env, args);
    }),
  },
  {
    id: 'dqa_workload_admin',
    label: 'DQA Workload Admin',
    icon: 'sampling_pool',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createInboxUrl('dqa-workload-admin', env, args);
    }),
  },
  // {
  //   id: 'e_drex',
  //   label: 'eDrex',
  //   icon: 'eDrex_logo',
  //   iconSource: 'ICON',
  //   url: createUrl((env, args) => {
  //     return ``;
  //   }),
  // },
  {
    id: 'epy_que',
    label: 'EPyQUE',
    icon: 'EPyQUE_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      // only prod, always show full path
      return `https://epyque.internal.epo.org/epyque/`;
    }),
  },
  // {
  //   id: 'espace_net',
  //   label: 'Espacenet',
  //   icon: 'EspaceNetLogo',
  //   iconSource: 'SVG',
  //   url: createUrl((env, args) => {
  //     return ``;
  //   }),
  // },
  {
    id: 'file_info',
    label: 'File Info',
    icon: 'biblio',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createInboxUrl('file-info', env, args);
    }),
  },
  {
    id: 'form_editor',
    label: 'Form editor',
    icon: 'description',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      const path = `/bmcd/forms-editor-mfe/${env}/`;
      if (args?.isInternalPath || args?.isRelativePath) return path;

      const domain = getDomainForEnv(env);
      return `${domain}${path}`;
    }),
  },
  {
    id: 'formalities_epup',
    label: 'EP/UP',
    icon: 'formalities_officer_fill',
    iconSource: 'ICON',
    url: createUrl((env, args) => createFormalitiesUrl('EPUP', env, args)),
  },
  {
    id: 'formalities_pctipea',
    label: 'PCT/IPEA',
    icon: 'formalities_officer_fill',
    iconSource: 'ICON',
    url: createUrl((env, args) => createFormalitiesUrl('PCTIPEA', env, args)),
  },
  {
    id: 'formalities_pctro',
    label: 'PCT/RO',
    icon: 'formalities_officer_fill',
    iconSource: 'ICON',
    url: createUrl((env, args) => createFormalitiesUrl('PCTRO', env, args)),
  },
  {
    id: 'intranet',
    label: 'Intranet',
    icon: 'IntranetLogo',
    iconSource: 'SVG',
    url: createUrl((env, args) => {
      return `https://intranet.epo.org/`;
    }),
  },
  // {
  //   id: 'landing_page',
  //   label: 'Landing Page',
  //   icon: 'LandingPageLogo',
  //   iconSource: 'SVG',
  //   url: createUrl((env, args) => {
  //     return ``;
  //   }),
  // },
  {
    id: 'manage_client_data',
    label: 'Manage Client Data',
    icon: 'BMCD_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => createBmcdUrl('manage_client_data', env, args)),
  },
  // {
  //   id: 'my_fips',
  //   label: 'MyFIPS',
  //   icon: undefined,
  //   iconSource: 'ICON',
  //   url: createUrl((env, args) => {
  //     return `https://myfips.internal.epo.org/`;
  //   }),
  // },
  {
    id: 'opst',
    label: 'Oral Proceedings Scheduling Tool',
    icon: 'OPST_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createServiceUrl('booking-tool', 'booking-tool-front', env, args);
    }),
  },
  {
    id: 'opus',
    label: 'Oral Proceedings User Service',
    icon: 'OPUS_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createServiceUrl('process-engine-platform', 'registration-panel-front', env, args);
    }),
  },
  {
    id: 'precla', // https://git.epo.org/enrichment-products/ClassAllocOldWiki/wiki/Environments
    label: 'PreCla',
    icon: 'preclatool_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return `${getDomainForEnv(env)}/preclassification/pre-classification-gateway-frontend-${env === 'prod' ? 'prod' : 'uat'}`;
    }),
  },
  {
    id: 'recla',
    label: 'ReCla',
    icon: 'reclatool_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      // no osa
      const resolveEnv = env === 'prod' ? 'prod' : 'intg';
      return `${getDomainForEnv(env)}/rtt/str-rcl-ui-${resolveEnv}/projects`;
    }),
  },
  {
    id: 'seql_verification',
    label: 'SEQL Verification',
    icon: 'dna',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createServiceUrl('biot', 'svs-manual-ui', env, args);
    }),
  },
  {
    id: 'service_desk',
    label: 'Service Desk',
    icon: 'EPOServicePortalLogo',
    iconSource: 'SVG',
    url: createUrl((env, args) => {
      return `https://epoprod.service-now.com/sp`;
    }),
  },
  {
    id: 'sls',
    label: 'SLS', // Single Legal Source
    icon: 'SLSLogo',
    iconSource: 'SVG',
    url: createUrl((env, args) => {
      // only prod
      return `${getDomainForEnv('prod')}/sls/sls-service-prod/ui`;
    }),
  },
  {
    id: 'smart_way_2',
    label: 'Smart Way 2',
    icon: 'Smartway2Logo',
    iconSource: 'SVG',
    url: createUrl((env, args) => {
      return `https://epo.smartway2book.com/scheduler.aspx`;
    }),
  },
  {
    id: 'success_factors',
    label: 'Success Factors',
    icon: 'SuccesFactorsLogo',
    iconSource: 'SVG',
    url: createUrl((env, args) => {
      return `https://performancemanager5.successfactors.eu/saml2/Login?company=EPO&RelayState=/login%3Fcompany%3DEPO`;
    }),
  },
  {
    id: 'task_management',
    label: 'Task Management',
    icon: 'task_management_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createInboxUrl('tasks', env, args);
    }),
  },
  {
    id: 'transfer_of_rights',
    label: 'Transfer of Rights',
    icon: 'BMCD_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => createBmcdUrl('transfer_of_rights', env, args)),
  },
  {
    id: 'workload_admin',
    label: 'Workload Admin',
    icon: 'group_filled',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createInboxUrl('workload-admin', env, args);
    }),
  },
  {
    id: 'awb_case_manager',
    label: 'AWB Case Manager',
    icon: 'dossier_portfolio_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createRoutedServiceUrl('boa', 'appeal-workbanch-frontend', 'cases', env, args);
    }),
  },
  {
    id: 'awb_task_manager',
    label: 'AWB Task Manager',
    icon: 'task_management_logo',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      return createRoutedServiceUrl('boa', 'appeal-workbanch-frontend', 'tasks', env, args);
    }),
  },
  {
    id: 'awb_bds',
    label: 'AWB Business Distribution Scheme',
    icon: 'scheme',
    iconSource: 'ICON',
    url: createUrl((env, args) => {
      const branch = env === 'prod' ? 'master' : 'develop';
      return args?.isRelativePath
        ? `boa/business-distribution-scheme-frontend-${branch}/`
        : `${getDomainForEnv(env)}/boa/business-distribution-scheme-frontend-${branch}/`;
    }),
  },
  // {
  //   id: 'wsa',
  //   label: 'Web Search Assistant',
  //   icon: 'WSALogo',
  //   iconSource: 'SVG',
  //   url: createUrl((env, args) => {
  //     return ``;
  //   }),
  // },
];

export const APP_ORDER_MAP: Record<string, number> = {
  added_matter_check: 1,
  ansera: 2,
  awb_bds: 3,
  awb_case_manager: 4,
  awb_task_manager: 5,
  canopee: 6,
  change_of_representation: 7,
  ckt: 8,
  clasma: 9,
  classera: 10,
  concept_manager: 11,
  create_form: 12,
  dfr: 13,
  dossier_portfolio: 14,
  dqa_workload_admin: 15,
  e_drex: 16,
  epy_que: 17,
  espace_net: 18,
  file_info: 19,
  form_editor: 20,
  formalities_epup: 21,
  formalities_pctipea: 22,
  formalities_pctro: 23,
  intranet: 24,
  landing_page: 25,
  manage_client_data: 26,
  my_fips: 27,
  opst: 28,
  opus: 29,
  precla: 30,
  recla: 31,
  seql_verification: 32,
  service_desk: 33,
  sls: 34,
  smart_way_2: 35,
  success_factors: 36,
  task_management: 37,
  transfer_of_rights: 38,
  workload_admin: 39,
  wsa: 40,
} as const;
