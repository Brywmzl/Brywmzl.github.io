'use strict';

const { createHash } = require('crypto');
const originalUpdates = require('../original-updates.json');

// Git checkout resets mtimes. Reuse the published date only while the
// Markdown still matches the imported version, including its front matter.
hexo.extend.filter.register('before_generate', async () => {
  for (const post of hexo.model('Post').toArray()) {
    if (!post.raw) continue;
    const source = post.raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    const hash = createHash('sha256').update(source).digest('hex');
    const published = originalUpdates[hash];
    if (published && post.updated.toISOString() !== published) {
      await post.update({ updated: new Date(published) });
    }
  }
}, 5);
