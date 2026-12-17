'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

// Update generated routes in a separate Git index. This leaves the source
// checkout, CNAME, MedBox and any other independently published files alone.
async function publish(checkOnly) {
  const cwd = hexo.base_dir;
  const run = (args, options = {}) => execFileSync('git', args, {
    cwd, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'], ...options
  }).trim();
  const official = /^(https:\/\/github\.com\/|git@github\.com:)Brywmzl\/Brywmzl\.github\.io(\.git)?$/i;
  if (run(['branch', '--show-current']) !== 'pages-source' ||
      !official.test(run(['remote', 'get-url', 'origin'])) ||
      !official.test(run(['remote', 'get-url', '--push', 'origin'])) ||
      hexo.config.deploy.branch !== 'gh-pages') {
    throw new Error('Use the Brywmzl.github.io pages-source checkout with gh-pages as the target.');
  }

  // A plain hexo deploy can be invoked with an old public/ directory.
  if (!hexo.route.list().length) await hexo.call('generate', { bail: true });
  const files = hexo.route.list();
  const reserved = /^(?:MedBox|CNAME|[.]git)(?:[/]|$)/i;
  if (['index.html', 'archives/index.html', 'content.json'].some(name => !files.includes(name)) ||
      files.some(name => reserved.test(name) || name.split('/').includes('..') ||
        !fs.lstatSync(path.join(hexo.public_dir, name)).isFile())) {
    throw new Error('Incomplete build or a route conflicts with a reserved site path.');
  }
  for (const { slug } of require('../protected-posts.json')) {
    const file = slug + '/index.html';
    if (!files.includes(file) || !fs.readFileSync(path.join(hexo.public_dir, file), 'utf8').includes('hbeData')) {
      throw new Error('Missing encrypted page for ' + slug);
    }
  }

  const branch = 'refs/heads/gh-pages';
  const tracking = 'refs/remotes/origin/gh-pages';
  run(['fetch', '--no-tags', 'origin', branch + ':' + tracking]);
  const parent = run(['rev-parse', tracking]);
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'hexo-publish-'));
  const index = path.join(scratch, 'index');
  const env = { ...process.env, GIT_INDEX_FILE: index };
  try {
    run(['read-tree', parent], { env });
    run(['--work-tree=' + hexo.public_dir, '--literal-pathspecs', 'add', '-f',
      '--pathspec-from-file=-', '--pathspec-file-nul'], {
      env, input: files.join('\0') + '\0'
    });
    const tree = run(['write-tree'], { env });
    for (const name of ['MedBox', 'CNAME']) {
      if (run(['rev-parse', parent + ':' + name]) !== run(['rev-parse', tree + ':' + name])) {
        throw new Error('Refusing to change ' + name);
      }
    }
    const summary = run(['diff', '--shortstat', parent, tree]);
    hexo.log.info('gh-pages %s, %d routes. MedBox and CNAME verified.', parent.slice(0, 7), files.length);
    hexo.log.info(summary || 'No changes.');
    if (checkOnly || !summary) return;
    const release = run(['commit-tree', tree, '-p', parent, '-m', 'Publish Hexo blog']);
    run(['push', 'origin', release + ':' + branch]);
  } finally {
    fs.rmSync(index, { force: true });
    fs.rmdirSync(scratch);
  }
}

hexo.extend.deployer.register('homepage', () => publish(false));
hexo.extend.console.register('homepage-check', 'Build and compare without pushing', () => publish(true));
