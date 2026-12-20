import type { SiteConfig } from '@/shared/config';

// What the site knows about itself: the product's name, where the site is published, the
// repository, how the extension is installed. The way in is the Chrome Web Store; the command box
// holds the other way, building it from source and loading it unpacked.
const GITHUB = 'https://github.com/localixai/localix-grammar';
const STORE = 'https://chromewebstore.google.com/detail/localix-grammar/jjknmlcmaipahifkabacpoppicimkfcj';
const DESCRIPTION =
  'Fixes spelling, grammar and punctuation in the editor you are typing in, as tracked edits you apply in one click, on the OpenRouter model you choose.';

const site: SiteConfig = {
  name: 'Localix Grammar',
  title: 'Localix Grammar: a precise, privacy-aware proofreader for Chrome',
  description: DESCRIPTION,
  url: 'https://localix.ai/grammar',
  github: GITHUB,
  // The site is a folder of the product's repository, not a repository of its own.
  sourceDir: 'site',
  // One step a line, so every step shows; Copy takes all four, which a shell runs in turn,
  // stopping at the first that fails.
  install: [['From source', `git clone \\\n${GITHUB} &&\ncd localix-grammar &&\nnpm ci --ignore-scripts &&\nnpm run build`]],
  image: {
    path: '/og.png',
    width: 2400,
    height: 1260,
    alt: 'Localix Grammar, a precise, privacy-aware proofreader for Chrome: a draft in a web editor with the Localix Grammar panel beside it, its corrections as tracked changes',
  },
  bar: {
    brand: { parent: { label: 'Localix', href: 'https://localix.ai' }, label: 'Grammar' },
    links: [
      { label: 'Docs', href: '/docs' },
      { label: 'Privacy', href: '/docs/privacy' },
      { label: 'GitHub', href: GITHUB },
    ],
    action: { label: 'Add to Chrome', href: STORE },
  },
  maker: { label: 'Localix Lab', href: 'https://localix.ai' },
  support: { label: 'Buy us a coffee', href: 'https://buymeacoffee.com/localix' },
  footer: {
    note: 'Localix Grammar is MIT-licensed and open source.',
    links: [
      { label: 'Docs', href: '/docs' },
      { label: 'Privacy policy', href: '/docs/privacy' },
      { label: 'GitHub', href: GITHUB },
      { label: 'Changelog', href: `${GITHUB}/blob/main/CHANGELOG.md` },
    ],
    ecosystem: {
      label: 'Localix Lab',
      links: [
        { label: 'All projects', href: 'https://localix.ai' },
        { label: 'Code', href: 'https://localix.ai/code' },
        { label: 'CLI', href: 'https://localix.ai/cli' },
        { label: 'Twin', href: 'https://localix.ai/twin' },
        { label: 'Plugins', href: 'https://localix.ai/plugins' },
        { label: 'flowdown', href: 'https://localix.ai/flowdown' },
        { label: 'flowschema', href: 'https://localix.ai/flowschema' },
        { label: 'flowapi', href: 'https://localix.ai/flowapi' },
        { label: 'Grammar', href: 'https://localix.ai/grammar' },
        { label: 'Privacy', href: 'https://localix.ai/privacy' },
        { label: 'X', href: 'https://x.com/localixai' },
      ],
    },
  },
  jsonLd: {
    '@type': 'SoftwareApplication',
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome 127 or later',
    license: 'https://opensource.org/licenses/MIT',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  // Usage statistics: Google Analytics 4, only after a visitor's yes (the lab's one property).
  analytics: {
    ga4: 'G-Q8WCW7ZLDD',
    notice: 'We count visits with Google Analytics, only with your yes, to see which pages help.',
    privacy: 'https://localix.ai/privacy',
  },
  // IndexNow: the lab's one key, on every site (lab-seo indexnow announces their pages).
  indexnow: '11254c49281269eef603b4537b75fb4c',
  llms: '> Localix Grammar is an open source Chrome extension that proofreads text in web editors with a model the user picks on OpenRouter: it fixes spelling, grammar and punctuation, shows each change as a tracked edit, and applies them in one click.',
};

export default site;
