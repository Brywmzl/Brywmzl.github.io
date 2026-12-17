'use strict';

const fs = require('fs');
const path = require('path');
const snapshots = require('../protected-posts.json');

hexo.extend.filter.register('after_init', () => {
  const local = path.join(hexo.base_dir, '_config.private.json');
  if (fs.existsSync(local)) {
    hexo.config.encrypt.tags = JSON.parse(fs.readFileSync(local, 'utf8')).tags;
  }
});

// A public checkout can rebuild the archives and search index from the
// already published ciphertext. Local Markdown takes precedence when present.
hexo.extend.filter.register('before_generate', async () => {
  const Post = hexo.model('Post');
  for (const snapshot of snapshots) {
    const { tags, categories, ...fields } = snapshot;
    const source = '_posts/' + fields.slug + '.md';
    const existing = Post.findOne({ source });
    if (existing && !existing.fromSnapshot) continue;
    const post = {
      ...fields, source, fromSnapshot: true, encrypt: true, more: fields.excerpt
    };
    const doc = existing ? await existing.replace(post) : await Post.insert(post);
    await doc.setCategories(categories);
    await doc.setTags(tags);
  }
}, 1);

hexo.extend.filter.register('before_generate', () => {
  for (const { slug } of snapshots) {
    const post = hexo.model('Post').findOne({ slug });
    if (!post || !post.encrypt || !post.content.includes('hbeData')) {
      throw new Error('Expected encrypted post for ' + slug);
    }
  }
}, 2000);
