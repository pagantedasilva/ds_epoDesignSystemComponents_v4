/*
 * Base64 updates
 * Neutral releases
 */
const base64_430 = [`edit_square`, `edit_square_outline`, `ai_stars`];
const base64_450 = [
  `BoA_logo`,
  `search_overview_logo`,
  `eDrex_logo`,
  `format_list_nested`,
  `legal_numbering`,
  `ansera_logo`,
];
const base64_490 = [
  `approval_delegation`,
  `general_authorisation`,
  `GENA`,
  `insert_content`,
  `insert_document_number`,
  `insert_document_reference`,
  `insert_reference`,
  `insert_to_cursor`,
  `insert_to_section`,
  `stamp`,
  `zoom_in_alt`,
  `zoom_out_alt`,
  `save_zoom_alt`,
  `plus`,
  `minus`,
];
const base64_410 = [
  `xml_doc`,
  `wallet`,
  `standard_deficiency`,
  `request_acceleration`,
  `library_add`,
  `insert_invitation`,
  `insert_chart`,
  `image_search`,
  `history`,
  `client_data_management`,
  `brightness_7`,
  `brightness_6`,
  `brightness_5`,
  `battery_full`,
  `assessment`,
  `ampersand`,
  `add_to_photos`,
  `CDM_logo`,
  // updated
  'standard_clauses',
  'strikethrough_s',
  'english_language',
  'french_language',
  'deutsch_language',
];
const base64_412 = ['cross_reference', 'info_off_outline', 'pencil_plus'];

/*
 * SVG releases
 */
const svg_410 = [`edit_square`, `edit_square_outline`, `ai_stars`];
const svg_420 = [
  `BoA_logo`,
  `search_overview_logo`,
  `eDrex_logo`,
  `format_list_nested`,
  `legal_numbering`,
  `ansera_logo`,
];
const svg_430 = [
  `approval_delegation`,
  `general_authorisation`,
  `GENA`,
  `insert_content`,
  `insert_document_number`,
  `insert_document_reference`,
  `insert_reference`,
  `insert_to_cursor`,
  `insert_to_section`,
  `stamp`,
  `zoom_in_alt`,
  `zoom_out_alt`,
  `save_zoom_alt`,
];

const svg_440 = [
  'xml_doc',
  'standard_deficiency',
  'request_acceleration',
  'image_search',
  'ampersand',
  'CDM_logo',
  'standard_clauses',
  'strikethrough_s',
  'english_language',
  'french_language',
  'deutsch_language',
  'add',
  'remove',
];

const svg_450 = [
  'LIP_logo',
  'PIP_logo',
  'convert_to_text',
  'polyline',
  'vector_search',
  'info_off_outline',
  'pencil_plus',
  'cross_reference',
];

export const VERSION_MAPPING = {
  SVGV2: {},
  SVGV3: {
    'v4.3': [...svg_410, ...svg_420, ...svg_430],
    'v4.4': svg_440,
    'v4.5': svg_450,
  },
  BASE64: {
    'v4.3': base64_430,
    'v4.5': base64_450,
    'v4.9': base64_490,
    'v4.10': base64_410,
    'v4.12': base64_412,
  },
} as const;

export const V3 = 'v3';
