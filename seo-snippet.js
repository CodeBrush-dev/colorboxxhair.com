// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.colorboxxhair.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.colorboxxhair.com/","title_tag":"Grey Coverage & Dimensional Color Neptune Beach | Color Boxx Hair Studio","meta_description":"Expert grey coverage, dimensional color, and highlights for women 40+ in Neptune Beach. Personalized salon experience with custom hair color and pro hair care."},{"page_url":"https://www.colorboxxhair.com/my-story","title_tag":"Hair Studio Neptune Beach & Pro Hair Care | Color Boxx Hair Studio","meta_description":"Meet Liz, Neptune Beach color specialist offering professional hair care and custom hair color in a private hair studio. Personalized salon experience you’ll love."},{"page_url":"https://www.colorboxxhair.com/the-care-collective","title_tag":"Professional Hair Care Neptune Beach | Color Boxx Hair Studio","meta_description":"Donation-based professional hair care in Neptune Beach. A calm, private salon experience providing dignified, personalized hair services for women in need."},{"page_url":"https://www.colorboxxhair.com/new-client","title_tag":"Color Services Neptune Beach for New Guests | Color Boxx Hair Studio","meta_description":"New to Color Boxx Hair Studio? Enjoy custom hair color, grey coverage, and highlights for women in Neptune Beach with a personalized salon experience."},{"page_url":"https://www.colorboxxhair.com/services","title_tag":"Color Services & Highlights for Women | Color Boxx Hair Studio","meta_description":"Explore color services in Neptune Beach: grey coverage, dimensional color, and highlights for women, plus Brazilian blowouts and pro hair care in a calm studio."},{"page_url":"https://www.colorboxxhair.com/contact","title_tag":"Hair Color Consultation Neptune Beach | Color Boxx Hair Studio","meta_description":"Contact Color Boxx Hair Studio in Neptune Beach for a hair color consultation, custom color services, and a personalized salon experience tailored to you."},{"page_url":"https://www.colorboxxhair.com/shop","title_tag":"Professional Hair Care Shop Neptune Beach | Color Boxx Hair Studio","meta_description":"Shop professional hair care and self care products from Color Boxx Hair Studio in Neptune Beach to maintain your custom hair color between salon visits."}],"keywords":["grey coverage neptune beach","dimensional color neptune beach","hair studio neptune beach","color services neptune beach","highlights for women","custom hair color","personalized salon experience","professional hair care","hair color consultation"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "@id": "https://www.colorboxxhair.com/#hair-salon",
  "name": "Color Boxx Hair Studio",
  "url": "https://www.colorboxxhair.com/",
  "description": "Color Boxx Hair Studio in Neptune Beach, FL specializes in expert grey coverage, modern blending, and sun-kissed highlights for women in their 40s, 50s, and beyond, using advanced 9-minute color technology in a calm, one-on-one salon environment.",
  "image": [
    "https://static.wixstatic.com/media/1fd22b_f230302ecbfc4c54bd67b2af47ee7570~mv2.png/v1/crop/x_5,y_0,w_2991,h_2500/fill/w_80,h_103,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logo%20I_White_Transparent%20Background.png",
    "https://static.wixstatic.com/media/1fd22b_f03c53de07274d45b8ee131064d98fce~mv2.jpg/v1/fill/w_1812,h_1208,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/_A7_7556.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/85947a_bc3774c44bc04ddb967f854c4eb49e95%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/85947a_bc3774c44bc04ddb967f854c4eb49e95%7Emv2.png",
  "telephone": "+1-904-865-0402",
  "email": "mailto:colorboxxhair@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1225 Atlantic Blvd, Suite 204",
    "addressLocality": "Neptune Beach",
    "addressRegion": "FL",
    "postalCode": "32266",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "30.322",
    "longitude": "-81.396"
  },
  "priceRange": "$$",
  "areaServed": {
    "@type": "City",
    "name": "Neptune Beach"
  },
  "sameAs": [
    "https://www.facebook.com",
    "https://www.instagram.com"
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Sunday",
        "Monday"
      ],
      "opens": "00:00",
      "closes": "00:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Tuesday",
      "opens": "13:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Wednesday",
      "opens": "10:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Thursday",
      "opens": "13:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Friday",
      "opens": "10:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "description": "9am–1pm every other Saturday",
      "opens": "09:00",
      "closes": "13:00"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Color Boxx Hair Studio Services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Color Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Color Refresh",
            "description": "Seamless gray coverage or tone refresh for rich, polished, radiant color. Includes customized color formula, precision haircut, and blow dry.",
            "price": "129.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Full Color Refresh",
            "description": "Full revival from roots to ends with customized color application, expert formulation, precision haircut, and professional blow dry.",
            "price": "144.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Full Coverage Dimensional Color",
            "description": "Complete gray coverage with natural-looking dimension using customized root color plus highlights or lowlights, haircut, and blow dry.",
            "price": "199.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Root Touch Up + Mini Highlight",
            "description": "Fresh roots with hairline highlights to softly brighten and refresh your look.",
            "price": "150.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Mini Root Touch Up",
            "description": "Quick root color around the hairline and part line for a freshly colored look when you are short on time.",
            "price": "40.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Highlight and Blonding Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Lighter and Brighter Partial Experience",
            "description": "Low-maintenance, lived-in, sun-kissed color that grows out seamlessly. Ideal for regularly balayaged or foiled guests, with or without root color. Includes consultation, custom formulation, haircut, and blow dry.",
            "price": "228.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Lighter and Brighter Full Experience",
            "description": "Full head of bright, luminous highlights customized to your ideal blonde, with optional soft root color, plus precision haircut and blow dry.",
            "price": "287.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Express Highlights",
            "description": "Face-framing babylights around the hairline to quickly brighten and open up the facial area. Can be added to any service.",
            "price": "75.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Smoothing and Styling Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Brazilian Blowout",
            "description": "Professional smoothing treatment to control frizz and unruly hair, with results lasting up to 12 weeks with proper maintenance.",
            "price": "275.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Brazilian Blowout Express",
            "description": "Express smoothing treatment to tame frizz with results lasting 4–6 weeks with proper maintenance.",
            "price": "125.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Haircut and Blow Dry",
            "description": "Haircut with a finished blow-dry style.",
            "price": "70.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          },
          {
            "@type": "Offer",
            "name": "Blowout",
            "description": "Relaxing shampoo with scalp massage and a fresh blow out.",
            "price": "55.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "eligibleCustomerType": "https://schema.org/IndividualCustomer"
          }
        ]
      }
    ]
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Lisa M"
      },
      "reviewBody": "Best hair colorist ever! My hair is gorgeous!"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Samantha S"
      },
      "reviewBody": "Liz is absolutely amazing! Every time I sit in her chair, I know I’m going to walk out feeling my best. She consistently nails both the cut and color—she listens carefully, offers great suggestions and always delivers results that exceed my expectations."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Michelle R"
      },
      "reviewBody": "I love getting my hair done by Liz! Not only is she a master of her craft, she makes you feel like an old friend. I’ve been going to her for about 4 years and don’t plan on stopping!"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
