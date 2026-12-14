export const prohibitedFormalNames = [
  "FortMilo",
  "Salesforce Security Observatory"
];

export const attributedProductName = "Fortmilo Security Observatory";

export const issue32Contract = Object.freeze({
  homepageTitle: "Fortmilo Security Observatory | Salesforce visibility",
  homepageDescription: "Recent Salesforce data theft campaigns abused connected apps and compromised OAuth tokens. Fortmilo Security Observatory shows which apps, grants and credentials can reach your org.",
  homepageSchemaDescription: "Fortmilo Security Observatory helps teams review connected apps, OAuth grants and credentials that can reach a Salesforce org.",
  homepageHeadline: "It wasn't hacked. It was authorised.",
  homepageSupport: "Recent Salesforce data theft campaigns abused connected apps and compromised OAuth tokens. Fortmilo Security Observatory shows which apps, grants and credentials can reach your org \u2014 before someone else uses them.",
  homepageEyebrow: "Free \u00b7 Salesforce native",
  homepageReadOnly: "Read-only Never changes the configuration it reviews.",
  homepageExplainable: "Explainable Findings trace back to their source evidence.",
  homepageNoScores: "No scores No grades, percentages or pass/fail.",
  homepageTrustStatement: "No tokens. No session IDs. No secrets. No certificate bodies. No raw IPs.",
  homepageScreenshotCaption: "Security Observatory \u2014 illustrative scan evidence.",
  homepageHistoricalNote: "Historical evidence, not a live or current scan.",
  homepageExploreCta: "Explore the product \u2192",
  homepageFreeLabel: "Free to use",
  homepageHowItWorksCta: "How it works \u2192",
  applicationGovernance: "Supported observed applications and integrations can become durable governed records that remain useful across rescans.",
  trustStrip: "No tokens · No session IDs · No secrets · No certificate bodies · No raw IPs",
  securityCenterHeading: "Alongside Salesforce Security Center",
  securityCenterParagraph: "Salesforce Security Center provides native security posture monitoring and security management for Salesforce orgs. Security Observatory is built around a different job: recording the applications, integrations and access that can reach your org, giving them accountable review context and keeping the evidence behind each entry. It is designed to complement Salesforce's native security capabilities, not replace them.",
  overviewTitle: "Fortmilo Security Observatory overview | FORTMILO",
  overviewDescription: "Explore the four review areas, current distribution status and evidence boundaries of Fortmilo Security Observatory for Salesforce.",
  externalConnectionsDescription: "Review governed applications, OAuth access, Named Credentials, External Credentials, Remote Site Settings, CSP Trusted Sites and public Salesforce surfaces.",
  distributionStatus: "Free public source is available on GitHub. Deploy via Salesforce CLI to a sandbox or Developer Edition org. Clean-org installation has not yet been validated for this source snapshot; production readiness is not established. No one-click package is currently offered.",
  homepageAvailabilityStatus: "Free source code is available on GitHub. Start in a Salesforce test org; production readiness is not yet established.",
  retiredFutureDirection: "Paid extensions for continuous monitoring, longer evidence history and estate-wide governance are under consideration for a later release.",
  packageLicenceBoundary: "Package Licence capacity evidence is available for managed packages that expose a Salesforce PackageLicense record. This is not a complete installed-package inventory.",
  homepageDisclaimer: "Security Observatory is independently developed and not affiliated with or endorsed by Salesforce, Inc. Salesforce is a trademark of Salesforce, Inc.",
  partnerFooter: "FORTMILO participates in the Salesforce Partner Program. Partner status does not imply Salesforce endorsement, AppExchange listing or completion of Salesforce Security Review. Fortmilo Security Observatory is independently developed and is not endorsed by Salesforce, Inc. Salesforce is a trademark of Salesforce, Inc.",
  visibleEmail: "info@fortmilo.co.uk"
});

export const publicDownloadableDocumentExtensions = Object.freeze([
  ".pdf",
  ".svg",
  ".md",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx"
]);

export const prohibitedEvidenceClaims = [
  ["Coverage type describes evidence", "detail level"].join(" "),
  ["Partial Evidence outcome", "tiles"].join(" "),
  ["run, scope or evidence", "detail level"].join(" "),
  ["CSV generation remains inside", "Salesforce"].join(" "),
  ["Collection, retention, review and CSV generation occur inside", "the subscriber Salesforce organisation"].join(" "),
  ["some usable assignment evidence was retained, but", "the full population could not be retained safely"].join(" "),
  ["Missing scope identified separately as Not assessed or", "Unavailable"].join(" ")
];

export const prohibitedPublicClaims = Object.freeze([
  "Salesforce approved",
  "Salesforce certified",
  "Salesforce recommended",
  "Salesforce sponsored Security Observatory",
  "AppExchange approved",
  "AppExchange certified",
  "AppExchange listed"
]);

function downloadableDocumentDetails(value) {
  if (typeof value !== "string") return null;
  const clean = value.split(/[?#]/u, 1)[0].replaceAll("\\", "/");
  const fileName = clean.split("/").at(-1) || "";
  const lowerName = fileName.toLowerCase();
  const extension = publicDownloadableDocumentExtensions.find((candidate) => lowerName.endsWith(candidate));
  if (!extension) return null;
  return { value, fileName, stem: fileName.slice(0, -extension.length) };
}

export function publicDocumentPathErrors(paths) {
  const documents = [...paths].map(downloadableDocumentDetails).filter(Boolean);
  const errors = [];

  for (const document of documents) {
    if (/^CURRENT_/iu.test(document.fileName)) {
      errors.push(`${document.value}: CURRENT_ public downloadable-document filename is prohibited`);
    }
    if (/[-_]v\d+(?:\.\d+)*$/iu.test(document.stem)) {
      errors.push(`${document.value}: versioned public downloadable-document filename is prohibited`);
    }
    if (/[-_](?:19|20)\d{2}(?:(?:[-_.]?\d{2}){2})$/u.test(document.stem)) {
      errors.push(`${document.value}: dated public downloadable-document filename is prohibited`);
    }
  }

  return errors;
}

export function parseAttributes(tag) {
  const attributes = new Map();
  for (const match of tag.matchAll(/([:\w-]+)\s*=\s*(["'])(.*?)\2/gu)) {
    attributes.set(match[1].toLowerCase(), match[3]);
  }
  return attributes;
}

function metadataValues(html) {
  const values = [];
  const allowedMetaKeys = new Set([
    "description",
    "og:description",
    "og:title",
    "og:image:alt",
    "twitter:image:alt"
  ]);

  for (const match of html.matchAll(/<meta\b[^>]*>/giu)) {
    const attributes = parseAttributes(match[0]);
    const key = (attributes.get("name") || attributes.get("property") || "").toLowerCase();
    if (allowedMetaKeys.has(key) && attributes.has("content")) values.push(attributes.get("content"));
  }

  for (const match of html.matchAll(/<[^>]+>/gu)) {
    const attributes = parseAttributes(match[0]);
    for (const key of ["alt", "aria-label"]) {
      if (attributes.has(key)) values.push(attributes.get(key));
    }
  }

  return values;
}

export function customerVisibleSurface(html) {
  const withoutComments = html.replace(/<!--[\s\S]*?-->/gu, " ");
  const jsonLd = [...withoutComments.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/giu)]
    .map((match) => match[1]);
  const withoutScriptsAndStyles = withoutComments
    .replace(/<script\b[\s\S]*?<\/script>/giu, " ")
    .replace(/<style\b[\s\S]*?<\/style>/giu, " ");
  const textNodes = withoutScriptsAndStyles.replace(/<[^>]+>/gu, " ");

  return decodeHtmlEntities([textNodes, ...metadataValues(withoutComments), ...jsonLd]
    .join(" "))
    .replace(/\s+/gu, " ")
    .trim();
}

function decodeHtmlEntities(value) {
  const namedEntities = new Map([
    ["amp", "&"],
    ["apos", "'"],
    ["gt", ">"],
    ["lt", "<"],
    ["nbsp", " "],
    ["quot", '"']
  ]);

  return value.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/giu, (entity, decimal, hexadecimal, named) => {
    if (decimal || hexadecimal) {
      const codePoint = Number.parseInt(decimal || hexadecimal, decimal ? 10 : 16);
      return Number.isSafeInteger(codePoint) && codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : entity;
    }
    return namedEntities.get(named.toLowerCase()) ?? entity;
  });
}

export function headingErrors(html) {
  const headingLevels = [...html.matchAll(/<h([1-6])\b[^>]*>/giu)].map((match) => Number(match[1]));
  const errors = [];
  const h1Count = headingLevels.filter((level) => level === 1).length;

  if (h1Count !== 1) errors.push(`expected exactly one H1, found ${h1Count}`);
  if (headingLevels.length && headingLevels[0] !== 1) errors.push("H1 must be first heading");

  for (let index = 1; index < headingLevels.length; index += 1) {
    if (headingLevels[index] > headingLevels[index - 1] + 1) {
      errors.push(`skipped H${headingLevels[index - 1]} to H${headingLevels[index]}`);
    }
  }

  return errors;
}

export function namingErrors(html, route) {
  const errors = [];
  const withoutComments = html.replace(/<!--[\s\S]*?-->/gu, " ");
  const jsonLd = [...withoutComments.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/giu)]
    .map((match) => match[1]);
  const textSegments = withoutComments
    .replace(/<script\b[\s\S]*?<\/script>/giu, " ")
    .replace(/<style\b[\s\S]*?<\/style>/giu, " ")
    .split(/<[^>]+>/gu)
    .map((value) => value.replace(/\s+/gu, " ").trim())
    .filter(Boolean);
  const surfaces = [...textSegments, ...metadataValues(withoutComments), ...jsonLd];

  for (const name of prohibitedFormalNames) {
    if (surfaces.some((surface) => surface.includes(name))) errors.push(`prohibited customer-visible name ${name}`);
  }

  for (const surface of surfaces) {
    const allowedBrandContext = surface
      .replaceAll(attributedProductName, "")
      .replaceAll("Luca Pacini, trading as Fortmilo", "");
    if (/\bFortmilo\b/u.test(allowedBrandContext)) {
      errors.push("Fortmilo brand must be styled FORTMILO outside the product name and legal operator attribution");
      break;
    }
  }

  return errors;
}

export function evidenceTerminologyErrors(value) {
  const errors = [];

  for (const claim of prohibitedEvidenceClaims) {
    if (value.toLowerCase().includes(claim.toLowerCase())) {
      errors.push(`prohibited evidence-semantics claim ${claim}`);
    }
  }

  return errors;
}

export function prohibitedPublicClaimErrors(value) {
  const surface = customerVisibleSurface(value).toLowerCase();
  return prohibitedPublicClaims
    .filter((claim) => surface.includes(claim.toLowerCase()))
    .map((claim) => `prohibited public claim ${claim}`);
}

function occurrenceCount(value, needle) {
  return value.split(needle).length - 1;
}

function requiredOccurrence(errors, surface, needle, count, label) {
  const actual = occurrenceCount(surface, needle);
  if (actual !== count) errors.push(`${label} must appear exactly ${count === 1 ? "once" : `${count} times`}, found ${actual}`);
}

function metadataContent(html, key) {
  for (const match of html.matchAll(/<meta\b[^>]*>/giu)) {
    const attributes = parseAttributes(match[0]);
    const candidate = (attributes.get("name") || attributes.get("property") || "").toLowerCase();
    if (candidate === key.toLowerCase()) return attributes.get("content") || "";
  }
  return "";
}

export function issue32PositioningErrors(html, route) {
  const surface = customerVisibleSurface(html);
  const lowerSurface = surface.toLowerCase();
  const errors = [];

  if (surface.includes(issue32Contract.retiredFutureDirection)) {
    errors.push("retired paid-extension roadmap statement must be absent from public content");
  }
  if (route === "security-observatory/index.html" && /\bFuture direction\b/iu.test(surface)) {
    errors.push("retired Future direction section must be absent");
  }
  const trustStripRoutes = new Set(["index.html", "security-observatory/index.html"]);
  if (surface.includes(issue32Contract.trustStrip) && !trustStripRoutes.has(route)) {
    errors.push("exact trust strip is allowed only on Home and the Security Observatory Overview");
  }

  requiredOccurrence(errors, surface, issue32Contract.homepageDisclaimer, 1, "independent-development disclaimer");
  if (!surface.includes(issue32Contract.visibleEmail)) errors.push("visible info@fortmilo.co.uk fallback is missing");

  const privateIdentifierPatterns = [
    /C:\\Users\\/iu,
    /\b[0-9a-f]{40}\b/iu,
    /\borigin\/[a-z0-9._/-]+\b/iu,
    /\b(?:private|internal).{0,32}\b(?:repository|repo|branch|source path|filesystem path|commit|sha)\b/iu,
    /\b(?:application|claim-review)\s+SHA\b/iu
  ];
  for (const pattern of privateIdentifierPatterns) {
    if (pattern.test(surface)) errors.push(`private application identifier matches ${pattern}`);
  }

  const firstSbs = surface.search(/\bSBS\b/u);
  const firstExpandedSbs = surface.indexOf("Security Benchmark for Salesforce (SBS)");
  if (firstSbs >= 0 && (firstExpandedSbs < 0 || firstExpandedSbs > firstSbs)) {
    errors.push("SBS must be expanded on first use");
  }

  const prohibitedPatterns = [
    [/Security Center Essentials/iu, "named Security Center product comparison"],
    [/full Security Center/iu, "named Security Center version comparison"],
    [/Compare capabilities/iu, "Compare capabilities CTA"],
    [/comparison table/iu, "comparison-table wording"],
    [/\b(?:winner|trophy|scoreboard)\b/iu, "winner/trophy/scoreboard wording"],
    [/\b(?:same as|better than|beats|more complete than|superior to)\b/iu, "superiority claim"],
    [/Salesforce.{0,24}\bpricing\b/iu, "Salesforce pricing claim"],
    [/\b(?:replacement for|alternative to|substitute for)\s+(?:Salesforce|Salesforce's|native Salesforce)/iu, "replacement claim"],
    [/\b(?:replaces?|replacing)\s+(?:Salesforce|Salesforce's|native Salesforce)/iu, "replacement claim"],
    [/<table\b[^>]*(?:class|id)=["'][^"']*(?:comparison|compare)[^"']*["']/iu, "comparison table markup"],
    [/\b(?:includes?|covers?|inventories|scans?)\s+External Client Apps?\b/iu, "External Client App V1 coverage claim"],
    [/External Client App inventory\s+(?:is|forms|provides)\s+(?:included|available|supported|part)/iu, "External Client App V1 coverage claim"],
    [/\bfrozen-user session (?:findings?|coverage)\s+(?:is|are)\s+(?:included|available|supported)/iu, "frozen-user session claim"],
    [/\b(?:finds?|flags?|detects?|surfaces?)\s+(?:current\s+)?sessions?\s+(?:for|held by)\s+frozen/iu, "frozen-user session claim"],
    [/\bSBS\b[^.]{0,80}\b(?:is|are)\s+(?:now\s+)?release-complete/iu, "release-complete SBS claim"],
    [/\bSBS[- ]compliant\b/iu, "SBS compliance claim"],
    [/\bSBS\s+certified\b/iu, "SBS certification claim"],
    [/\b\d+(?:\.\d+)?%\s+(?:SBS\s+)?compliant\b/iu, "SBS percentage claim"],
    [/\b\d+\s+of\s+\d+\s+controls?\s+passed\b/iu, "SBS passed-controls claim"],
    [/\bbenchmark\s+(?:score|grade|percentage)\b/iu, "benchmark score claim"],
    [/\b(?:Security Observatory|the product|Free V1|V1)\s+(?:is|provides|offers|delivers|ensures|guarantees)\s+(?:fully\s+)?(?:compliant|certified|complete|comprehensive|exhaustive|real[- ]?time)\b/iu, "unsupported absolute product claim"],
    [/\b(?:guarantees?|proves?)\s+(?:a\s+)?clean\s+(?:result|state|bill of health)\b/iu, "unsupported clean-result claim"],
    [/\b(?:now|currently)\s+available for public installation\b/iu, "public-installation claim"],
    [/\b(?:passed|completed|has completed)\s+Salesforce Security Review\b/iu, "Security Review completion claim"]
  ];
  for (const [pattern, label] of prohibitedPatterns) {
    if (pattern.test(html) || pattern.test(surface)) errors.push(`prohibited ${label}`);
  }

  const relationshipSurface = route === "index.html"
    ? surface.replace(issue32Contract.securityCenterParagraph, "")
    : surface;
  if (
    /\b(?:complements?|replaces?|replacement|alternative|substitute)\b.{0,80}\bSalesforce\b/iu.test(relationshipSurface)
    || /\bSalesforce\b.{0,80}\b(?:complements?|replaces?|replacement|alternative|substitute)\b/iu.test(relationshipSurface)
  ) {
    errors.push("unapproved Salesforce product-relationship claim");
  }

  if (/Security Center/iu.test(surface)) {
    errors.push(route === "index.html"
      ? "Security Center copy is not part of the approved homepage"
      : "Security Center may appear only on the homepage");
  }

  if (route === "index.html") {
    const requiredHomepageCopy = [
      issue32Contract.homepageEyebrow,
      issue32Contract.homepageHeadline,
      issue32Contract.homepageSupport,
      issue32Contract.homepageReadOnly,
      issue32Contract.homepageExplainable,
      issue32Contract.homepageNoScores,
      issue32Contract.homepageTrustStatement,
      issue32Contract.homepageScreenshotCaption,
      issue32Contract.homepageHistoricalNote,
      issue32Contract.homepageExploreCta,
      issue32Contract.homepageFreeLabel,
      issue32Contract.homepageHowItWorksCta
    ];
    for (const copy of requiredHomepageCopy) {
      if (!surface.includes(copy)) errors.push("homepage missing approved copy: " + copy);
    }
    if (!surface.includes(issue32Contract.homepageAvailabilityStatus)) errors.push("homepage availability statement is missing");
    if (!html.includes('href="/security-observatory/#get-started"')) errors.push("homepage download and installation link is missing");
    if ([...html.matchAll(/<section\b/giu)].length !== 4) errors.push("homepage must contain exactly four main content blocks");
    if (/<h2\b/iu.test(html)) errors.push("homepage must not contain H2 headings");
    requiredOccurrence(errors, surface, issue32Contract.homepageSchemaDescription, 1, "homepage schema description");
    if (!html.includes('src="/assets/security-observatory-credentials-endpoints.png"')) errors.push("homepage must use the Credentials & Endpoints evidence crop");
    if (!html.includes('href="/security-observatory/"') || !html.includes('href="/architecture-security.html"')) errors.push("homepage CTA destination is missing");
    const title = /<title>(.*?)<\/title>/iu.exec(html)?.[1] || "";
    if (title !== issue32Contract.homepageTitle) errors.push("homepage title metadata does not match the approved positioning");
    for (const key of ["description", "og:description"]) {
      if (metadataContent(html, key) !== issue32Contract.homepageDescription) errors.push("homepage " + key + " metadata does not match visible positioning");
    }
  }

  if (route === "security-observatory/index.html") {
    requiredOccurrence(errors, surface, issue32Contract.trustStrip, 1, "Overview trust strip");
    requiredOccurrence(errors, surface, "Four areas of review", 1, "four-area overview heading");
    requiredOccurrence(errors, surface, issue32Contract.distributionStatus, 1, "accurate distribution status");
    for (const url of ["https://github.com/Fortmilo/security-observatory","https://github.com/Fortmilo/security-observatory/archive/refs/heads/main.zip","https://github.com/Fortmilo/security-observatory/blob/main/QUICKSTART.md"]) {
      if (!html.includes(`href="${url}"`)) errors.push("Overview missing public source or installation link: " + url);
    }
    for (const anchor of ["#findings", "#connections", "#identity-access", "#entitlements-assets"]) {
      if (!html.includes(`id="${anchor.slice(1)}"`)) errors.push(`Overview missing ${anchor} capability section`);
    }
    if (!html.includes('href="/security-observatory/evidence.html"')) errors.push("Overview must link to Evidence & Coverage");
    if (!html.includes('href="/architecture-security.html"')) errors.push("Overview must link to Architecture & Security");
    const title = /<title>(.*?)<\/title>/iu.exec(html)?.[1] || "";
    if (title !== issue32Contract.overviewTitle) errors.push("Overview title metadata does not match the approved positioning");
    for (const key of ["description", "og:description"]) {
      if (metadataContent(html, key) !== issue32Contract.overviewDescription) errors.push(`Overview ${key} metadata does not match visible positioning`);
    }
  }

  const compatibilityTargets = new Map([
    ["security-observatory/findings.html", "findings"],
    ["security-observatory/external-connections.html", "connections"],
    ["security-observatory/identity-access.html", "identity-access"],
    ["security-observatory/entitlements-assets.html", "entitlements-assets"]
  ]);
  if (compatibilityTargets.has(route)) {
    requiredOccurrence(errors, surface, "This guide is now part of the product overview.", 1, "compatibility notice");
    if (!html.includes(`href="/security-observatory/#${compatibilityTargets.get(route)}"`)) errors.push("compatibility page must link to its overview section");
  }

  if (["security-observatory/index.html", "security-observatory/evidence.html"].includes(route)) {
    for (const boundary of [
      "not a Salesforce product",
      "a benchmark by FORTMILO",
      "not endorsed or supported by Salesforce",
      "version-bound",
      "Manual Required",
      "Not Covered",
      "CC BY-SA 4.0"
    ]) {
      if (!lowerSurface.includes(boundary.toLowerCase())) errors.push(`${route}: missing SBS boundary ${boundary}`);
    }
  }

  if (route === "security-observatory/evidence.html") {
    if (/partial and open|not a release-complete/iu.test(surface)) errors.push("stale SBS development disclaimer remains");
    if (!surface.includes("What a Security Benchmark for Salesforce control reference means")) errors.push("positive SBS evidence boundary is missing");
  }

  return errors;
}

export function uniqueIdErrors(markup) {
  const seen = new Set();
  const errors = [];
  for (const match of markup.matchAll(/\bid\s*=\s*(["'])(.*?)\1/giu)) {
    const id = match[2];
    if (!id) errors.push("empty id attribute");
    else if (seen.has(id)) errors.push(`duplicate id ${id}`);
    else seen.add(id);
  }
  return errors;
}

export function landmarkErrors(html) {
  const errors = [];
  const count = (pattern) => [...html.matchAll(pattern)].length;
  if (count(/<a\b[^>]*class=["'][^"']*\bskip-link\b[^"']*["'][^>]*href=["']#main["'][^>]*>/giu) !== 1) {
    errors.push("expected exactly one skip link to #main");
  }
  if (count(/<main\b[^>]*\bid=["']main["'][^>]*>/giu) !== 1) errors.push("expected exactly one main landmark with id main");
  if (count(/<header\b[^>]*class=["'][^"']*\bsite-header\b[^"']*["'][^>]*>/giu) !== 1) errors.push("expected exactly one site header landmark");
  if (count(/<footer\b[^>]*class=["'][^"']*\bsite-footer\b[^"']*["'][^>]*>/giu) !== 1) errors.push("expected exactly one site footer landmark");
  if (count(/<nav\b[^>]*aria-label=["'][^"']+["'][^>]*>/giu) < 1) errors.push("expected at least one labelled navigation landmark");
  return errors;
}

export function imageMarkupErrors(html) {
  const errors = [];
  for (const match of html.matchAll(/<img\b[^>]*>/giu)) {
    const attributes = parseAttributes(match[0]);
    const source = attributes.get("src") || "unnamed image";
    if (!attributes.has("alt")) errors.push(`${source}: image is missing alt text`);
    for (const dimension of ["width", "height"]) {
      const value = attributes.get(dimension);
      if (!value || !/^[1-9]\d*$/u.test(value)) errors.push(`${source}: image is missing a positive declared ${dimension}`);
    }
  }
  return errors;
}

export function canonicalMetadataErrors(html, expectedCanonical, { noindex = false } = {}) {
  const canonicalLinks = [...html.matchAll(/<link\b[^>]*\brel=["']canonical["'][^>]*>/giu)];
  if (noindex) return canonicalLinks.length ? ["noindex page must not declare canonical metadata"] : [];
  if (canonicalLinks.length !== 1) return [`expected exactly one canonical link, found ${canonicalLinks.length}`];
  const attributes = parseAttributes(canonicalLinks[0][0]);
  return attributes.get("href") === expectedCanonical ? [] : [`canonical URL must be ${expectedCanonical}`];
}

function textContent(value) {
  return value.replace(/<[^>]+>/gu, " ").replace(/\s+/gu, " ").trim();
}

export function standaloneSvgAccessibilityErrors(svg) {
  const errors = [];
  const titles = [...svg.matchAll(/<title\b([^>]*)>([\s\S]*?)<\/title>/giu)];
  const descriptions = [...svg.matchAll(/<desc\b([^>]*)>([\s\S]*?)<\/desc>/giu)];
  if (titles.length !== 1) errors.push(`expected exactly one SVG title, found ${titles.length}`);
  if (descriptions.length !== 1) errors.push(`expected exactly one SVG desc, found ${descriptions.length}`);
  const root = /<svg\b[^>]*>/iu.exec(svg)?.[0];
  if (!root) return [...errors, "missing SVG root"];
  const rootAttributes = parseAttributes(root);
  if (rootAttributes.get("role") !== "img") errors.push("SVG root must have role img");
  const labelledBy = (rootAttributes.get("aria-labelledby") || "").split(/\s+/u).filter(Boolean);
  for (const match of [...titles, ...descriptions]) {
    const id = parseAttributes(`<node ${match[1]}>`).get("id");
    if (!id || !labelledBy.includes(id)) errors.push("SVG title and desc IDs must be referenced by aria-labelledby");
  }
  if (titles.length === 1) {
    const title = textContent(titles[0][2]);
    const visibleText = [...svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/giu)].map((match) => textContent(match[1])).join(" ");
    if (!title || !visibleText.includes(title)) errors.push("SVG title must align with visible diagram text");
  }
  return errors;
}

export function publicCopyRevisionErrors(html, publicationDate) {
  const revisions = [...html.matchAll(/\bdata-public-copy-revision\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/giu)]
    .map((match) => match[1] ?? match[2] ?? match[3]);

  return revisions
    .filter((revision) => revision !== publicationDate)
    .map((revision) => `data-public-copy-revision ${revision} does not match current publication date ${publicationDate}`);
}
