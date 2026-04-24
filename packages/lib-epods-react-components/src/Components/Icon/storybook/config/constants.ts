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

export const VERSION_MAPPING = {
  SVGV2: {},
  SVGV3: {
    'v4.3': [...svg_410, ...svg_420, ...svg_430],
  },
  BASE64: {
    'v4.3': base64_430,
    'v4.5': base64_450,
    'v4.9': base64_490,
  },
} as const;

export const V3 = 'v3';
