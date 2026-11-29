// Fælles data for alle artikler
export default {
  layout: "layouts/article.njk",
  tags: ["artikel"],
  ogType: "article",
  eleventyComputed: {
    // Google viser ca. 60 tegn – navnet tilføjes kun, når der er plads
    metaTitle: (data) => {
      const t = (data.seoTitle || data.title).trim();
      return t.length + 15 <= 60 ? `${t} | Nadja Kuszon` : t;
    },
  },
};
