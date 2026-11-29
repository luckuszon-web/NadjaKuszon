// Sidetitel uden HTML-escaping (titlen escapes én gang i layoutet)
export default {
  eleventyComputed: {
    metaTitle: (data) => `${data.kategori.name} – artikler | Nadja Kuszon`,
  },
};
