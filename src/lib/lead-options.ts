/** Answer options of the landing-page survey. Client-safe: no server imports. */
export const leadSpheres = ['alltag', 'pflege', 'arzt', 'it', 'gastro', 'logistik', 'bau', 'reinigung', 'verkauf', 'other'] as const;
export const leadLevels = ['none', 'A1', 'A2', 'B1'] as const;
export const leadCountries = ['de', 'at', 'other'] as const;
export const LEAD_COMMENT_MAX = 1000;
export type LeadSphere = typeof leadSpheres[number];
export type LeadLevel = typeof leadLevels[number];
export type LeadCountry = typeof leadCountries[number];
