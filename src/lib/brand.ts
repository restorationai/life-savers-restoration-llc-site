// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "life-savers-restoration-llc",
  displayName: "Life Savers Restoration LLC",
  shortName: "Life Savers Restoration LLC",
  legalName: "Life Savers Restoration LLC",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Life Savers Restoration",
  domain: "lifesaversrestorationvegas.com",
  canonicalUrl: "https://lifesaversrestorationvegas.com",
  phone: "(702) 845-1325",
  phoneRaw: "+17028451325",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(702) 930-8647",
  trackingPhoneRaw: "+17029308647",
  email: "info@lifesaversrestoration.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2019",
  primaryCity: "Henderson",
  primaryState: "NV",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Henderson, NV & the Las Vegas Valley",
  serviceRegionDetail: "North Las Vegas, Boulder City, Spring Valley, Summerlin South, Paradise, Winchester",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Henderson",
  addressState: "NV",
  streetAddress: "7685 Commercial Way Ste G",
  postalCode: "89011",
  lat: "36.0319602",
  lng: "-114.9822716",
  placeId: "ChIJSxyUH2zVyIARwWXDMRxNoos",
  googleCid: "",
  imagesBase: "https://images.lifesaversrestorationvegas.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-EGE48LYQVZ",
  clarityProjectId: "zluchbtdd5",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["0091001"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://www.nvcontractorsboard.com/",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm", "IICRC WRT (Water)", "IICRC ASD (Structural Drying)", "IICRC AMRT (Mold)", "IICRC FSRT (Fire & Smoke)", "EPA Lead-Safe Certified", "OSHA Trained"] as string[],
  trustBadges: ["IICRC Certified Firm", "Licensed & Insured", "24/7 Emergency Service", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipPSKWgsftS9VbVnY110UJGE0MJBADYtg16fs1Zw.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipMnO3FLaI_e7BZpG3OmN_GPb10Jc9KJ5oBGJuFt.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipNltytOkYjjDoAW4Q4vBJwn9gksDKzXHEjn8KCf.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipMstlx71YYqoER1lkiA4hL9Xzn3UviLehcXhPH8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipPoIyVDVLh8YRFpVHr5rs68ZDFu2fgWtTkQhTUB.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipOmAMuDCNqlsUA3bKdLws11Yc2BmcdhQOaUfmUD.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipOb6lVNmJ4p3DIHw23SutkAwi23ByY25DclxHj4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipPqxJ4BD38nX4bndxpDAJ3xgQmhtQanFoTYS-_F.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipNj9CkR7Uqz_meqy3wSXvW2XnhXXbq4GGymQC8-.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipODMN-nxHZEFMfVIhXrbfB2aQRe6AJ2xHUriUJn.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipNQTSAUlCiNvPYPhbasXEL_6Ld3REZARLqrd1Vt.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipPxdgyF6iFnt7tA3HXilw_6jNqb78DiLCoztL2z.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipOj4hQMw8phrLI5lAsqsN4557TLqq-wMn43WrwT.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipOh-lf7tOBicXU44eSlZtqgOI5w2GMc1aviODnf.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipMPWkSdym0nAR6sfLhLiVgBXfKYyiHAEgiKFnHA.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipOFJZsl6UBMQaJYUQ_LdspEzRK0yco4RxebDL2L.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipPRwDUFOaYqWsDLoQuxisyrRW3lZDE_xUOVg_51.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipMF3sd_J9k0XPz2EDLReAlKNa5TO2_ZHXZkcMa0.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipO8j1zk0QhOrr_EBZCuTMvJKEmD9vf3CgmXtQmn.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipPIgTG8-3RCo3Vmm8xoxYyQISUCoyfzs88B048i.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipO0Y2NGycg_AZyPJLfSHA_lrK4ttuozkLEYmbuI.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipNKQXdQZFMyelglgREAVh2on2x53SUko6HPW8Bf.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipOPx1bt755_YK8Jju-pG88gAP4NHA1PE9061WtL.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785953272818/job-photos/posted/gbp-AF1QipPm5j6jnHPmd6WbQE01y-vvR9a5-_Ozkvtr3Fgl.jpg"] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=10061689300988421569", "https://www.yelp.com/biz/life-savers-restoration-henderson", "https://www.bbb.org/us/nv/henderson/profile/fire-water-damage-restoration/life-savers-restoration-llc-1086-90068182", "https://maps.apple.com/place?place-id=I460631CB250672E&address=7685+Commercial+Way%2C+Ste+G%2C+Henderson%2C+NV++89011%2C+United+States&coordinate=36.049802%2C-115.023178&name=Life+Savers+Restoration&_provider=9902", "https://www.bing.com/maps/search?style=r&q=Life+Savers+Restoration%2C+7685+Commercial+Way%2C+Henderson%2C+NV+89011%2C+United+States&ss=id.local_ypid%3A%22YNF5F9163E27EF0BFC%22&st=Life+Savers+Restoration&sfa=7685+Commercial+Way%2C+Henderson%2C+NV+89011%2C+United+States&FORM=QBMV&cp=36.050137%7E-115.023209&lvl=16", "https://www.houzz.com/pro/webuser-359873700/life-savers-restoration-llc", "https://homeguide.com/nv/henderson/water-damage-restoration/life-savers-restoration-llc-UlP_1GhU4", "https://www.yellowpagesdirectory.com/Henderson-NV/Life+Savers+Restoration+LLC/75688"] as string[],
  awards: [{"name": "Best of Las Vegas Gold Winner", "year": "2025", "organizer": "Las Vegas Review-Journal", "url": "https://www.bestoflasvegas.com/", "image": "/images/badges/best-of-las-vegas-2025.png", "kind": "poll", "text": "Voted Best of Las Vegas Gold Winner 2025 (Las Vegas Review-Journal)", "badge": "Voted Best 2025", "sealTitle": "Voted Best of Las Vegas Gold Winner 2025", "sealSub": "Las Vegas Review-Journal", "cardTitle": "Voted Best of Las Vegas Gold Winner"}, {"name": "Best of Las Vegas Gold Winner", "year": "2024", "organizer": "Las Vegas Review-Journal", "url": "https://www.bestoflasvegas.com/", "image": "/images/badges/best-of-las-vegas-2024.png", "kind": "poll", "text": "Voted Best of Las Vegas Gold Winner 2024 (Las Vegas Review-Journal)", "badge": "Voted Best 2024", "sealTitle": "Voted Best of Las Vegas Gold Winner 2024", "sealSub": "Las Vegas Review-Journal", "cardTitle": "Voted Best of Las Vegas Gold Winner"}, {"name": "Best of Las Vegas Gold Winner", "year": "2023", "organizer": "Las Vegas Review-Journal", "url": "https://www.bestoflasvegas.com/", "image": "/images/badges/best-of-las-vegas-2023.png", "kind": "poll", "text": "Voted Best of Las Vegas Gold Winner 2023 (Las Vegas Review-Journal)", "badge": "Voted Best 2023", "sealTitle": "Voted Best of Las Vegas Gold Winner 2023", "sealSub": "Las Vegas Review-Journal", "cardTitle": "Voted Best of Las Vegas Gold Winner"}, {"name": "Best Water Damage Restoration Services in North Las Vegas, NV", "year": "2026", "category": "Water Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/water-damage/nevada/north-las-vegas", "kind": "list", "text": "Rated one of the best water damage restoration services in North Las Vegas, NV by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best water damage restoration services in North Las Vegas, NV", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best water damage restoration services in North Las Vegas, NV"}] as { name: string; year?: string | number; category?: string; organizer?: string; url?: string; image?: string; short?: string; kind?: string; text?: string; badge?: string; sealTitle?: string; sealSub?: string; cardTitle?: string }[],
  awardsSection: {"headline": "Voted and Rated the Best in Las Vegas", "intro": "Independent recognition from the Las Vegas Review-Journal and Expertise.com."} as { headline: string; intro: string },
  credentials: [{"name": "Contractor License", "kind": "license", "number": "0091001", "state": "NV", "url": "https://www.nvcontractorsboard.com/", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC ASD (Structural Drying)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "ASD"}, {"name": "IICRC AMRT (Mold)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "AMRT"}, {"name": "IICRC FSRT (Fire & Smoke)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "FSRT"}, {"name": "EPA Lead-Safe Certified", "kind": "certification", "authority": "U.S. EPA", "holder": "company"}, {"name": "OSHA Trained", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in NV (#0091001)"}, {"text": "IICRC-certified technicians (WRT, ASD, AMRT, FSRT)"}, {"text": "IICRC Certified Firm"}, {"text": "EPA Lead-Safe Certified"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.8",
  gbpReviewCount: "251",
  gbpReviews: [
    { author: "Maria", rating: 5, text: "Rudy has lived up to Life Restoration!! He was quick to come and assess what needs to be done. Was fast in having his guys come and fix the water damage! He was really helpful on what steps we need to take to submit to our insurance company. his steady hands during this time was a blessing! He…", when: "December 2026" },
    { author: "Sarah", rating: 5, text: "Life Savers is an amazing company and aptly named; they genuinely care and will go the extra mile to meet their clients’ needs! No matter what the situation, they will fully restore your property and your peace of mind! 5 stars!", when: "November 2026" },
    { author: "M", rating: 5, text: "Responded quickly, professionally and overall a huge help to deal with a stressful situation for a fair price. Very thankful", when: "November 2026" },
    { author: "Michael", rating: 5, text: "Got the job done right and were empathetic to an insurance payment process HOA mishandled. They did me nothing but good 👍.", when: "October 2026" },
    { author: "Janet", rating: 5, text: "Rudy has been a lifesaver that’s an understatement unto itself. He’s been my therapist. He’s been my counselor he’s been my guide. He’s been just about everything you could possibly need and that’s not even talking about restoring my house. My house is down to it studs right now and he’s got me…", when: "October 2026" },
    { author: "Gena", rating: 5, text: "Excellent and professional technicians, whom came in assessed the damages and got to work in a very well planned timeline. Although the fans are very noisy, we would have to watch out for any kind of water flow if there’s any water you used with tubes.", when: "September 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Henderson, NV.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Life Savers Restoration LLC serves Henderson and the surrounding NV area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
