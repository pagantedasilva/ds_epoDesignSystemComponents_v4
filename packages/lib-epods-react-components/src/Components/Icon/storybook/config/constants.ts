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

export const VERSION_MAPPING = {
  SVG: {
    'v4.1': svg_410,
    'v4.2': svg_420,
  },
  BASE64: {
    'v4.3': base64_430,
    'v4.5': base64_450,
    'v4.9': base64_490,
  },
} as const;

export const V3 = 'v3';
