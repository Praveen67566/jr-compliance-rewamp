import { cache } from "react";

import { publicContentLinks } from "@/lib/public-paths";
import { isPublicCountrySlug } from "@/lib/service-route-config";
import { publicSiteUrl } from "@/lib/site-url";

import { fallbackAboutPage } from "@/data/about-page-fallback";
import { bisCertificationAdPage } from "@/data/bis-certification-ad-fallback";
import { bisAdsPage } from "@/data/bis-ads-fallback";
import { fallbackCareersPage } from "@/data/careers-page-fallback";
import {
  bureauIndianStandardsFallback,
  bureauIndianStandardsSlugs,
} from "@/data/bureau-indian-standards-pages-fallback";
import {
  companyRegistrationFallback,
  companyRegistrationSlugs,
} from "@/data/company-registration-pages-fallback";
import { fallbackContactPage } from "@/data/contact-page-fallback";
import {
  fssaiServiceFallback,
  fssaiServiceSlugs,
} from "@/data/fssai-service-pages-fallback";
import {
  fundRaisingFallback,
  fundRaisingSlugs,
} from "@/data/fund-raising-pages-fallback";
import {
  governmentLicenseCertificationFallback,
  governmentLicenseCertificationSlugs,
} from "@/data/government-license-certification-pages-fallback";
import { fallbackHomepage } from "@/data/homepage-fallback";
import {
  iprServiceFallback,
  iprServiceSlugs,
} from "@/data/ipr-service-pages-fallback";
import {
  importExportServiceFallback,
  importExportServiceSlugs,
} from "@/data/import-export-service-pages-fallback";
import {
  labourComplianceFallback,
  labourComplianceSlugs,
} from "@/data/labour-compliance-pages-fallback";
import { legalPageFallback } from "@/data/legal-pages-fallback";
import {
  pollutionAdvisoryFallback,
  pollutionAdvisorySlugs,
} from "@/data/pollution-advisory-pages-fallback";
import { mcaServiceFallback, mcaServiceSlugs } from "@/data/mca-service-pages-fallback";
import {
  sebiBusinessRegistrationFallback,
  sebiBusinessRegistrationSlugs,
} from "@/data/sebi-business-registration-pages-fallback";
import {
  taxAccountingFallback,
  taxAccountingSlugs,
} from "@/data/tax-accounting-pages-fallback";
import {
  getAerbApprovalPageFromStrapi,
  getAerbApprovalSlugsFromStrapi,
  getAboutPageFromStrapi,
  getCareersPageFromStrapi,
  getBureauEnergyEfficiencyPageFromStrapi,
  getBureauEnergyEfficiencySlugsFromStrapi,
  getBureauIndianStandardsPageFromStrapi,
  getBureauIndianStandardsSlugsFromStrapi,
  getCdscoRegistrationPageFromStrapi,
  getCdscoRegistrationSlugsFromStrapi,
  getCompanyRegistrationPageFromStrapi,
  getCompanyRegistrationSlugsFromStrapi,
  getContactPageFromStrapi,
  getCrawlerContentFromStrapi,
  getFssaiServicePageFromStrapi,
  getFssaiServiceSlugsFromStrapi,
  getFundRaisingPageFromStrapi,
  getFundRaisingSlugsFromStrapi,
  getGovernmentLicenseCertificationPageFromStrapi,
  getGovernmentLicenseCertificationSlugsFromStrapi,
  getGlobalCertificatePageFromStrapi,
  getGlobalCertificatePathsFromStrapi,
  getGlobalCountryPageFromStrapi,
  getGlobalCountrySlugsFromStrapi,
  getHomepageFromStrapi,
  getIprServicePageFromStrapi,
  getIprServiceSlugsFromStrapi,
  getImportExportServicePageFromStrapi,
  getImportExportServiceSlugsFromStrapi,
  getLabourCompliancePageFromStrapi,
  getLabourComplianceSlugsFromStrapi,
  getLegalPageFromStrapi,
  getLmpcCertificationPageFromStrapi,
  getLmpcCertificationSlugsFromStrapi,
  getPollutionAdvisoryPageFromStrapi,
  getPollutionAdvisorySlugsFromStrapi,
  getMcaServicePageFromStrapi,
  getMcaServiceSlugsFromStrapi,
  getSebiBusinessRegistrationPageFromStrapi,
  getSebiBusinessRegistrationSlugsFromStrapi,
  getStqcPageFromStrapi,
  getStqcSlugsFromStrapi,
  getTaxAccountingPageFromStrapi,
  getTaxAccountingSlugsFromStrapi,
  getTelecommunicationEngineeringCentrePageFromStrapi,
  getTelecommunicationEngineeringCentreSlugsFromStrapi,
  getWirelessPlanningCoordinationPageFromStrapi,
  getWirelessPlanningCoordinationSlugsFromStrapi,
} from "@/lib/strapi";
import type {
  AboutPageContent,
  AerbApprovalPageContent,
  BisAdsPageContent,
  BureauEnergyEfficiencyPageContent,
  CareersPageContent,
  BureauIndianStandardsPageContent,
  CdscoRegistrationPageContent,
  CompanyRegistrationPageContent,
  ContactPageContent,
  FssaiServicePageContent,
  FundRaisingPageContent,
  GovernmentLicenseCertificationPageContent,
  GlobalCertificatePageContent,
  GlobalCountryPageContent,
  HomepageContent,
  ImportExportServicePageContent,
  IprServicePageContent,
  LabourCompliancePageContent,
  LegalPageContent,
  LegalPageSlug,
  LmpcCertificationPageContent,
  PollutionAdvisoryPageContent,
  McaServicePageContent,
  SebiBusinessRegistrationPageContent,
  StqcPageContent,
  TaxAccountingPageContent,
  TelecommunicationEngineeringCentrePageContent,
  WirelessPlanningCoordinationPageContent,
} from "@/lib/types";

/** Global link discovery lists identities only; it never recursively loads page content. */
function cachePublicPage<Args extends unknown[], Result>(loader: (...args: Args) => Promise<Result>) {
  return cache(async (...args: Args): Promise<Result> => {
    const content = await loader(...args);
    if (!content) return content;
    const { getPublicGlobalLinks } = await import("@/lib/global-routes");
    return publicContentLinks(content, publicSiteUrl().origin, await getPublicGlobalLinks());
  });
}

export const getHomepage = cachePublicPage(async function getHomepage(): Promise<HomepageContent> {
  return (await getHomepageFromStrapi(fallbackHomepage)) ?? fallbackHomepage;
});

/** Static campaign and shared fallback chrome; deliberately makes no CMS request. */
export function getBisAdsPage(): BisAdsPageContent {
  const whatsAppHref = `https://api.whatsapp.com/send?${new URLSearchParams({
    phone: "919266450125",
    text: "Hi, I'd like to know more about BIS certification for my product.",
    type: "phone_number",
    app_absent: "0",
  })}`;

  return {
    ...bisAdsPage,
    site: {
      ...fallbackHomepage.site,
      logo: "/images/jrc-logo.png",
      whatsAppHref,
    },
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
    whatsAppHref,
    trustedLabel: bisCertificationAdPage.trustedLabel,
    trustedBrands: fallbackHomepage.trustedLogos.slice(0, 6),
  };
}

/** This campaign is intentionally local-only, including its form copy and logos. */
export function getBisCertificationAdPage() {
  return bisCertificationAdPage;
}

export const getAboutPage = cachePublicPage(async function getAboutPage(): Promise<AboutPageContent> {
  return (await getAboutPageFromStrapi(fallbackAboutPage)) ?? fallbackAboutPage;
});

export const getCareersPage = cachePublicPage(async function getCareersPage(): Promise<CareersPageContent> {
  return (await getCareersPageFromStrapi(fallbackCareersPage)) ?? fallbackCareersPage;
});

export const getContactPage = cachePublicPage(async function getContactPage(): Promise<ContactPageContent> {
  return (await getContactPageFromStrapi(fallbackContactPage)) ?? fallbackContactPage;
});

export const getLegalPage = cachePublicPage(async function getLegalPage(
  slug: LegalPageSlug,
): Promise<LegalPageContent> {
  const page = legalPageFallback(slug);
  if (!page) {
    // LegalPageSlug is fixed, so this protects runtime JavaScript callers only.
    throw new Error(`Missing legal-page fallback for ${slug}.`);
  }

  const fallback: LegalPageContent = {
    ...page,
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };

  return (await getLegalPageFromStrapi(slug, fallback)) ?? fallback;
});

export const getCompanyRegistrationPage = cachePublicPage(async function getCompanyRegistrationPage(
  slug: string,
): Promise<CompanyRegistrationPageContent | null> {
  const page = companyRegistrationFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: CompanyRegistrationPageContent | null = page
    ? {
        ...page,
        ...chromeFallback,
      }
    : null;

  return (
    (await getCompanyRegistrationPageFromStrapi(slug, fallback, chromeFallback)) ?? fallback
  );
});

export const getCompanyRegistrationSlugs = cache(
  async function getCompanyRegistrationSlugs(): Promise<string[]> {
    const strapiSlugs = await getCompanyRegistrationSlugsFromStrapi();
    return [...new Set([...companyRegistrationSlugs, ...strapiSlugs])];
  },
);

export const getMcaServicePage = cachePublicPage(async function getMcaServicePage(
  slug: string,
): Promise<McaServicePageContent | null> {
  const page = mcaServiceFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: McaServicePageContent | null = page
    ? {
        ...page,
        ...chromeFallback,
      }
    : null;

  return (await getMcaServicePageFromStrapi(slug, fallback, chromeFallback)) ?? fallback;
});

export const getMcaServiceSlugs = cache(async function getMcaServiceSlugs(): Promise<string[]> {
  const strapiSlugs = await getMcaServiceSlugsFromStrapi();
  return [...new Set([...mcaServiceSlugs, ...strapiSlugs])];
});

export const getImportExportServicePage = cachePublicPage(async function getImportExportServicePage(
  slug: string,
): Promise<ImportExportServicePageContent | null> {
  const page = importExportServiceFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: ImportExportServicePageContent | null = page
    ? {
        ...page,
        ...chromeFallback,
      }
    : null;

  return (
    (await getImportExportServicePageFromStrapi(slug, fallback, chromeFallback)) ?? fallback
  );
});

export const getImportExportServiceSlugs = cache(
  async function getImportExportServiceSlugs(): Promise<string[]> {
    const strapiSlugs = await getImportExportServiceSlugsFromStrapi();
    return [...new Set([...importExportServiceSlugs, ...strapiSlugs])];
  },
);

export const getGovernmentLicenseCertificationPage = cachePublicPage(
  async function getGovernmentLicenseCertificationPage(
    slug: string,
  ): Promise<GovernmentLicenseCertificationPageContent | null> {
    const page = governmentLicenseCertificationFallback(slug);
    const chromeFallback = {
      site: fallbackHomepage.site,
      navigation: fallbackHomepage.navigation,
      footer: fallbackHomepage.footer,
    };
    const fallback: GovernmentLicenseCertificationPageContent | null = page
      ? {
          ...page,
          ...chromeFallback,
        }
      : null;

    return (
      (await getGovernmentLicenseCertificationPageFromStrapi(
        slug,
        fallback,
        chromeFallback,
      )) ?? fallback
    );
  },
);

export const getGovernmentLicenseCertificationSlugs = cache(
  async function getGovernmentLicenseCertificationSlugs(): Promise<string[]> {
    const strapiSlugs = await getGovernmentLicenseCertificationSlugsFromStrapi();
    return [...new Set([...governmentLicenseCertificationSlugs, ...strapiSlugs])];
  },
);

export const getIprServicePage = cachePublicPage(async function getIprServicePage(
  slug: string,
): Promise<IprServicePageContent | null> {
  const page = iprServiceFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: IprServicePageContent | null = page
    ? { ...page, ...chromeFallback }
    : null;

  return (await getIprServicePageFromStrapi(slug, fallback, chromeFallback)) ?? fallback;
});

export const getIprServiceSlugs = cache(async function getIprServiceSlugs(): Promise<string[]> {
  const strapiSlugs = await getIprServiceSlugsFromStrapi();
  return [...new Set([...iprServiceSlugs, ...strapiSlugs])];
});

export const getFssaiServicePage = cachePublicPage(async function getFssaiServicePage(
  slug: string,
): Promise<FssaiServicePageContent | null> {
  const page = fssaiServiceFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: FssaiServicePageContent | null = page
    ? { ...page, ...chromeFallback }
    : null;

  return (await getFssaiServicePageFromStrapi(slug, fallback, chromeFallback)) ?? fallback;
});

export const getFssaiServiceSlugs = cache(async function getFssaiServiceSlugs(): Promise<string[]> {
  const strapiSlugs = await getFssaiServiceSlugsFromStrapi();
  return [...new Set([...fssaiServiceSlugs, ...strapiSlugs])];
});

export const getSebiBusinessRegistrationPage = cachePublicPage(
  async function getSebiBusinessRegistrationPage(
    slug: string,
  ): Promise<SebiBusinessRegistrationPageContent | null> {
    const page = sebiBusinessRegistrationFallback(slug);
    const chromeFallback = {
      site: fallbackHomepage.site,
      navigation: fallbackHomepage.navigation,
      footer: fallbackHomepage.footer,
    };
    const fallback: SebiBusinessRegistrationPageContent | null = page
      ? { ...page, ...chromeFallback }
      : null;

    return (
      (await getSebiBusinessRegistrationPageFromStrapi(slug, fallback, chromeFallback)) ?? fallback
    );
  },
);

export const getSebiBusinessRegistrationSlugs = cache(
  async function getSebiBusinessRegistrationSlugs(): Promise<string[]> {
    const strapiSlugs = await getSebiBusinessRegistrationSlugsFromStrapi();
    return [...new Set([...sebiBusinessRegistrationSlugs, ...strapiSlugs])];
  },
);

export const getTaxAccountingPage = cachePublicPage(async function getTaxAccountingPage(
  slug: string,
): Promise<TaxAccountingPageContent | null> {
  const page = taxAccountingFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: TaxAccountingPageContent | null = page
    ? { ...page, ...chromeFallback }
    : null;

  return (await getTaxAccountingPageFromStrapi(slug, fallback, chromeFallback)) ?? fallback;
});

export const getTaxAccountingSlugs = cache(
  async function getTaxAccountingSlugs(): Promise<string[]> {
    const strapiSlugs = await getTaxAccountingSlugsFromStrapi();
    return [...new Set([...taxAccountingSlugs, ...strapiSlugs])];
  },
);

export const getLabourCompliancePage = cachePublicPage(async function getLabourCompliancePage(
  slug: string,
): Promise<LabourCompliancePageContent | null> {
  const page = labourComplianceFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: LabourCompliancePageContent | null = page
    ? { ...page, ...chromeFallback }
    : null;

  return (await getLabourCompliancePageFromStrapi(slug, fallback, chromeFallback)) ?? fallback;
});

export const getLabourComplianceSlugs = cache(
  async function getLabourComplianceSlugs(): Promise<string[]> {
    const strapiSlugs = await getLabourComplianceSlugsFromStrapi();
    return [...new Set([...labourComplianceSlugs, ...strapiSlugs])];
  },
);

export const getFundRaisingPage = cachePublicPage(async function getFundRaisingPage(
  slug: string,
): Promise<FundRaisingPageContent | null> {
  const page = fundRaisingFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: FundRaisingPageContent | null = page
    ? { ...page, ...chromeFallback }
    : null;

  return (await getFundRaisingPageFromStrapi(slug, fallback, chromeFallback)) ?? fallback;
});

export const getFundRaisingSlugs = cache(
  async function getFundRaisingSlugs(): Promise<string[]> {
    const strapiSlugs = await getFundRaisingSlugsFromStrapi();
    return [...new Set([...fundRaisingSlugs, ...strapiSlugs])];
  },
);

export const getBureauIndianStandardsPage = cachePublicPage(
  async function getBureauIndianStandardsPage(
    slug: string,
  ): Promise<BureauIndianStandardsPageContent | null> {
    const page = bureauIndianStandardsFallback(slug);
    const chromeFallback = {
      site: fallbackHomepage.site,
      navigation: fallbackHomepage.navigation,
      footer: fallbackHomepage.footer,
    };
    const fallback: BureauIndianStandardsPageContent | null = page
      ? { ...page, ...chromeFallback }
      : null;

    return (
      (await getBureauIndianStandardsPageFromStrapi(slug, fallback, chromeFallback)) ?? fallback
    );
  },
);

export const getBureauIndianStandardsSlugs = cache(
  async function getBureauIndianStandardsSlugs(): Promise<string[]> {
    const strapiSlugs = await getBureauIndianStandardsSlugsFromStrapi();
    return [...new Set([...bureauIndianStandardsSlugs, ...strapiSlugs])];
  },
);

export const getPollutionAdvisoryPage = cachePublicPage(async function getPollutionAdvisoryPage(
  slug: string,
): Promise<PollutionAdvisoryPageContent | null> {
  const page = pollutionAdvisoryFallback(slug);
  const chromeFallback = {
    site: fallbackHomepage.site,
    navigation: fallbackHomepage.navigation,
    footer: fallbackHomepage.footer,
  };
  const fallback: PollutionAdvisoryPageContent | null = page
    ? { ...page, ...chromeFallback }
    : null;

  return (await getPollutionAdvisoryPageFromStrapi(slug, fallback, chromeFallback)) ?? fallback;
});

export const getPollutionAdvisorySlugs = cache(
  async function getPollutionAdvisorySlugs(): Promise<string[]> {
    const strapiSlugs = await getPollutionAdvisorySlugsFromStrapi();
    return [...new Set([...pollutionAdvisorySlugs, ...strapiSlugs])];
  },
);

const cmsOnlyApprovalChromeFallback = {
  site: fallbackHomepage.site,
  navigation: fallbackHomepage.navigation,
  footer: fallbackHomepage.footer,
};

export const getTelecommunicationEngineeringCentrePage = cachePublicPage(
  async function getTelecommunicationEngineeringCentrePage(
    slug: string,
  ): Promise<TelecommunicationEngineeringCentrePageContent | null> {
    return getTelecommunicationEngineeringCentrePageFromStrapi(
      slug,
      null,
      cmsOnlyApprovalChromeFallback,
    );
  },
);

export const getTelecommunicationEngineeringCentreSlugs = cache(
  async function getTelecommunicationEngineeringCentreSlugs(): Promise<string[]> {
    return getTelecommunicationEngineeringCentreSlugsFromStrapi();
  },
);

export const getWirelessPlanningCoordinationPage = cachePublicPage(
  async function getWirelessPlanningCoordinationPage(
    slug: string,
  ): Promise<WirelessPlanningCoordinationPageContent | null> {
    return getWirelessPlanningCoordinationPageFromStrapi(
      slug,
      null,
      cmsOnlyApprovalChromeFallback,
    );
  },
);

export const getWirelessPlanningCoordinationSlugs = cache(
  async function getWirelessPlanningCoordinationSlugs(): Promise<string[]> {
    return getWirelessPlanningCoordinationSlugsFromStrapi();
  },
);

export const getBureauEnergyEfficiencyPage = cachePublicPage(
  async function getBureauEnergyEfficiencyPage(
    slug: string,
  ): Promise<BureauEnergyEfficiencyPageContent | null> {
    return getBureauEnergyEfficiencyPageFromStrapi(
      slug,
      null,
      cmsOnlyApprovalChromeFallback,
    );
  },
);

export const getBureauEnergyEfficiencySlugs = cache(
  async function getBureauEnergyEfficiencySlugs(): Promise<string[]> {
    return getBureauEnergyEfficiencySlugsFromStrapi();
  },
);

export const getCdscoRegistrationPage = cachePublicPage(
  async function getCdscoRegistrationPage(
    slug: string,
  ): Promise<CdscoRegistrationPageContent | null> {
    return getCdscoRegistrationPageFromStrapi(slug, null, cmsOnlyApprovalChromeFallback);
  },
);

export const getCdscoRegistrationSlugs = cache(
  async function getCdscoRegistrationSlugs(): Promise<string[]> {
    return getCdscoRegistrationSlugsFromStrapi();
  },
);

export const getAerbApprovalPage = cachePublicPage(async function getAerbApprovalPage(
  slug: string,
): Promise<AerbApprovalPageContent | null> {
  return getAerbApprovalPageFromStrapi(slug, null, cmsOnlyApprovalChromeFallback);
});

export const getAerbApprovalSlugs = cache(
  async function getAerbApprovalSlugs(): Promise<string[]> {
    return getAerbApprovalSlugsFromStrapi();
  },
);

export const getLmpcCertificationPage = cachePublicPage(async function getLmpcCertificationPage(
  slug: string,
): Promise<LmpcCertificationPageContent | null> {
  return getLmpcCertificationPageFromStrapi(slug, null, cmsOnlyApprovalChromeFallback);
});

export const getLmpcCertificationSlugs = cache(
  async function getLmpcCertificationSlugs(): Promise<string[]> {
    return getLmpcCertificationSlugsFromStrapi();
  },
);

export const getStqcPage = cachePublicPage(async function getStqcPage(
  slug: string,
): Promise<StqcPageContent | null> {
  return getStqcPageFromStrapi(slug, null, cmsOnlyApprovalChromeFallback);
});

export const getStqcSlugs = cache(async function getStqcSlugs(): Promise<string[]> {
  return getStqcSlugsFromStrapi();
});

const cmsOnlyGlobalChromeFallback = {
  site: fallbackHomepage.site,
  navigation: fallbackHomepage.navigation,
  footer: fallbackHomepage.footer,
};

export const getGlobalCountryPage = cachePublicPage(async function getGlobalCountryPage(
  country: string,
): Promise<GlobalCountryPageContent | null> {
  if (!isPublicCountrySlug(country)) return null;
  return getGlobalCountryPageFromStrapi(country, cmsOnlyGlobalChromeFallback);
});

export const getGlobalCountrySlugs = cache(
  async function getGlobalCountrySlugs(): Promise<string[]> {
    return [...new Set(await getGlobalCountrySlugsFromStrapi())].filter(isPublicCountrySlug);
  },
);

export const getGlobalCertificatePage = cachePublicPage(async function getGlobalCertificatePage(
  country: string,
  slug: string,
): Promise<GlobalCertificatePageContent | null> {
  if (!isPublicCountrySlug(country)) return null;
  return getGlobalCertificatePageFromStrapi(
    country,
    slug,
    cmsOnlyGlobalChromeFallback,
  );
});

export const getGlobalCertificatePaths = cache(
  async function getGlobalCertificatePaths(): Promise<
    Array<{ country: string; slug: string }>
  > {
    const seen = new Set<string>();

    return (await getGlobalCertificatePathsFromStrapi()).filter(({ country, slug }) => {
      if (!isPublicCountrySlug(country)) return false;
      const key = `${country}/${slug}`;
      if (seen.has(key)) {
        return false;
      }

      seen.add(key);
      return true;
    });
  },
);

/** AI exports deliberately bypass the local page fallbacks. */
export const getCrawlerContent = cache(async function getCrawlerContent() {
  return getCrawlerContentFromStrapi(cmsOnlyGlobalChromeFallback);
});
