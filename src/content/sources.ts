// Primary sources for carbon-market content. Review these before publishing
// any regulatory statement, and record the review date in MARKET_CONTENT_REVIEWED.

export const SOURCES = {
  beeIcm: {
    title: "Bureau of Energy Efficiency — Indian Carbon Market",
    url: "https://www.beeindia.gov.in/show_content.php?lang=1&level=1&lid=294&ls_id=116",
  },
  beeOffset: {
    title: "BEE — Detailed Procedure for Offset Mechanism (CCTS)",
    url: "https://beeindia.gov.in/sites/default/files/Detailed%20Procedure%20for%20Offset%20Mechanism_CCTS.pdf",
  },
  cerc: {
    title: "CERC — Carbon Credit Certificate trading regulations (2026)",
    url: "https://cercind.gov.in/regulations/205-Noti.pdf",
  },
  pib: {
    title: "Press Information Bureau — Ministry of Environment update (December 2026)",
    url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2352355&lang=1&reg=3",
  },
  verraVv: {
    title: "Verra — Validation and Verification",
    url: "https://verra.org/validation-verification/",
  },
} as const;

/**
 * Date (YYYY-MM-DD) a qualified person last checked the Carbon Markets pages
 * against the sources above. Leave null until that review has happened;
 * the "Last reviewed" line is hidden while it is null.
 */
export const MARKET_CONTENT_REVIEWED: string | null = null;
