import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://me.kunaisn.net',
  trailingSlash: 'always',
  markdown: {
    processor: satteri({
      features: {
        gfm: { footnotes: { label: '脚注', backLabel: '本文の{reference}へ戻る' } },
      },
    }),
    shikiConfig: {
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
      defaultColor: 'light-dark()',
    },
  },
});
