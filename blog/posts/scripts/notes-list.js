'use strict';

/**
 * 随手记栏目：按分类「随手记」生成 /notes/ 分页列表（Fluid archive-list），
 * 不维护手写介绍页。
 */
const pagination = require('hexo-pagination');

const NOTES_CATEGORY = '随手记';
const NOTES_PATH = 'notes/';

const NOTES_LAYOUT = `<%
page.layout = 'archive';
page.title = '${NOTES_CATEGORY}';
page.subtitle = '${NOTES_CATEGORY}';
page.banner_img = theme.page.banner_img || theme.archive.banner_img;
page.banner_img_height = theme.page.banner_img_height || theme.archive.banner_img_height || 60;
page.banner_mask_alpha = theme.page.banner_mask_alpha != null
  ? theme.page.banner_mask_alpha
  : (theme.archive.banner_mask_alpha != null ? theme.archive.banner_mask_alpha : 0.3);
var cat = site.categories.find({name: '${NOTES_CATEGORY}'}).filter(function (c) { return c.length; }).data[0];
%>
<%- partial('_partials/archive-list.ejs', { params: { key: 'archive', postTotal: cat ? cat.posts.length : page.posts.length } }) %>
`;

hexo.extend.filter.register('before_generate', function () {
  hexo.theme.setView('notes.ejs', NOTES_LAYOUT);
});

hexo.extend.generator.register('notes_list', function (locals) {
  const category = locals.categories.toArray().find((c) => c.name === NOTES_CATEGORY);
  if (!category || !category.length) {
    return [];
  }

  const perPage = this.config.per_page || 10;
  const paginationDir = this.config.pagination_dir || 'page';
  const posts = category.posts.sort('-date');

  return pagination(NOTES_PATH, posts, {
    perPage,
    layout: ['notes', 'archive', 'index'],
    format: paginationDir + '/%d/',
    data: {
      category: NOTES_CATEGORY
    }
  });
});
