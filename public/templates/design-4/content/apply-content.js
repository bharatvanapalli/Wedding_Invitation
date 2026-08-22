(function () {
  "use strict";

  const hiddenNames = new Set([
    "Brand Logo",
    "Brand Name"
  ]);

  function removeWatermarksAndDisableExternalLinks() {
    document.querySelectorAll("#__framer-badge-container, .__framer-badge").forEach((el) => el.remove());

    document.querySelectorAll("[data-framer-name]").forEach((el) => {
      const name = (el.getAttribute("data-framer-name") || "").trim();
      if (name.toLowerCase().includes("watermark") || hiddenNames.has(name)) el.remove();
    });

    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (/^(https?:|mailto:|tel:)/i.test(href) || /instagram|whatsapp|wa\.me|maps\.app|framer/i.test(href)) {
        a.removeAttribute("href");
        a.removeAttribute("target");
        a.removeAttribute("rel");
        a.style.pointerEvents = "none";
      }
    });
  }

  function applyTextReplacements() {
    const config = window.DESIGN_4_TEXT_SECTIONS || {};
    const replacements = Array.isArray(config.replacements) ? config.replacements : [];
    if (!replacements.length || !document.body) return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const node of nodes) {
      let value = node.nodeValue || "";
      for (const item of replacements) {
        if (!item || !item.find) continue;
        value = value.split(item.find).join(item.replace || "");
      }
      node.nodeValue = value;
    }
  }

  function applyImageReplacements() {
    const config = window.DESIGN_4_IMAGE_SECTIONS || {};
    const replacements = Array.isArray(config.replacements) ? config.replacements : [];
    const images = Array.from(document.images);

    for (const item of replacements) {
      if (!item || !item.src) continue;
      let targets = [];
      if (item.selector) targets = Array.from(document.querySelectorAll(item.selector));
      else if (Number.isInteger(item.index) && images[item.index]) targets = [images[item.index]];
      else if (item.match) targets = images.filter((img) => (img.currentSrc || img.src || "").includes(item.match));

      for (const img of targets) {
        img.src = item.src;
        img.removeAttribute("srcset");
        if (item.alt !== undefined) img.alt = item.alt;
        if (item.objectFit) img.style.objectFit = item.objectFit;
        if (item.objectPosition) img.style.objectPosition = item.objectPosition;
      }
    }
  }

  function applyAll() {
    removeWatermarksAndDisableExternalLinks();
    applyTextReplacements();
    applyImageReplacements();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyAll, { once: true });
  } else {
    applyAll();
  }

  new MutationObserver(applyAll).observe(document.documentElement, { childList: true, subtree: true });
})();
