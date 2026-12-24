// Eleventyの設定。src/のテンプレートとデータから_site/を生成し、
// CSS、JavaScript、画像は加工せずそのまま複製する。
module.exports = function (eleventyConfig) {
  for (const directory of ['css', 'js', 'images', 'favicon_images']) {
    eleventyConfig.addPassthroughCopy(directory);
  }

  // yearを持つ項目を新しい順に並べる。元のデータは変更しない。業績と助成の一覧で使う。
  const sortByYearDesc = (items = []) => (
    [...items].sort((left, right) => right.year - left.year)
  );

  eleventyConfig.addFilter('sortByYearDesc', sortByYearDesc);
  // 業績を新しい順に並べ、年ごとの見出しを付けられるように同じ年でまとめる。
  eleventyConfig.addFilter('groupByYearDesc', (items = []) => (
    sortByYearDesc(items).reduce((groups, publication) => {
      const currentGroup = groups.at(-1);

      if (!currentGroup || currentGroup.year !== publication.year) {
        groups.push({
          year: publication.year,
          publications: [publication],
        });
      } else {
        currentGroup.publications.push(publication);
      }

      return groups;
    }, [])
  ));

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      data: '_data',
      output: '_site',
    },
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
    templateFormats: ['njk'],
  };
};
