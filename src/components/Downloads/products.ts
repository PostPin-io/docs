import type {IconName} from './icons';

// Everything the download page offers. Asset names contain the version (see the main repo's
// release workflow and packages/desktop/electron-builder.yml), so each download is matched by a
// pattern against the assets of the releases. A download that no release has yet stays hidden, so
// platforms can be listed here before they ship.
//
// The page asks which program the visitor works in and shows the downloads of the product that
// program needs. To add a program, add it to PROGRAMS with its app icon (128×128 PNG in
// static/img/hosts/, the same files as packages/plugin-core/src/ui/logos/ in the main repo) and
// its page under /plugins; a plugin of its own also gets a product in PRODUCTS.

export type Os = 'mac' | 'windows' | 'linux';

export interface Download {
  /** several for a file that works on all of them, e.g. Premiere's .ccx */
  os: Os | Os[];
  /** shown on the button, e.g. "Universal" or "x64"; empty for none */
  arch: string;
  pattern: RegExp;
  /** replaces "<OS> · <arch>" on the button, e.g. for files that aren't platform specific */
  label?: string;
  /** CPU architecture for highlighting the visitor's platform, if the download is specific */
  cpu?: 'x64' | 'arm64';
  /** another format of its OS' main download (.deb next to the AppImage): never highlighted */
  alternative?: boolean;
}

export interface Product {
  id: string;
  name: string;
  /** what it's for, one line; `{program}` becomes the chosen program's name */
  description: string;
  /** a monochrome icon in currentColor, or an image in static/ (host app icons) */
  icon: {name: IconName} | {src: string};
  downloads: Download[];
  /**
   * Instead of download buttons: one button to a docs page, for products that aren't installed
   * from a file, like the server. `release` finds the release whose version the row shows.
   */
  link?: {label: string; to: string; release: RegExp};
  /** a docs page about it, linked next to the version */
  guide?: {label: string; to: string};
  /** a button to a docs page for a way to get it that isn't a release file, e.g. a Docker image */
  extra?: {label: string; meta: string; icon: IconName; to: string};
  /** many downloads: only the visitor's own shows, the others behind "Other platforms" */
  collapse?: boolean;
}

/** A program PostPin works with. The page asks for it first, then shows what to download. */
export interface Program {
  /** in the page's URL, ?program=<id>; the slug of its page under /plugins */
  id: string;
  name: string;
  /** who makes it, the small line above the name */
  vendor: string;
  /** its app icon in static/img/hosts/ */
  icon: string;
  /** its page with the install steps */
  guide: string;
  /** the product it needs, a key of PRODUCTS */
  product: keyof typeof PRODUCTS;
  /**
   * The OSes it runs on, when the product has downloads for more (PostPin Desktop has a Linux
   * build, Pro Tools no Linux version): the page leaves the others out
   */
  os?: Os[];
}

export const PRODUCTS = {
  resolve: {
    id: 'resolve',
    name: 'PostPin for DaVinci Resolve',
    description: 'Workflow integration plugin for DaVinci Resolve Studio',
    icon: {src: '/img/hosts/davinci-resolve.png'},
    downloads: [
      {os: 'mac', arch: 'Universal', pattern: /^PostPin-Resolve-.+\.pkg$/},
      // one installer for both, it installs Resolve's native module for the machine's CPU
      {os: 'windows', arch: 'x64 & ARM64', pattern: /^PostPin-Resolve-.+\.exe$/},
    ],
  },
  premiere: {
    id: 'premiere',
    name: 'PostPin for Premiere Pro',
    description: 'Panel for Adobe Premiere Pro',
    icon: {src: '/img/hosts/premiere-pro.png'},
    downloads: [
      // a UXP plugin: one .ccx for every platform Premiere runs on
      {os: ['mac', 'windows'], arch: '', pattern: /^PostPin-Premiere-.+\.ccx$/},
    ],
  },
  aftereffects: {
    id: 'aftereffects',
    name: 'PostPin for After Effects',
    description: 'Panel for Adobe After Effects (Beta)',
    icon: {src: '/img/hosts/after-effects.png'},
    downloads: [
      // a UXP plugin like Premiere's: one .ccx for macOS and Windows
      {os: ['mac', 'windows'], arch: '', pattern: /^PostPin-AfterEffects-.+\.ccx$/},
    ],
  },
  desktop: {
    id: 'desktop',
    name: 'PostPin Desktop',
    description: 'Standalone app that runs next to {program}',
    // the app's own icon (plugin-electron/assets/icon.png in the main repo, 128 px)
    icon: {src: '/img/postpin-desktop.png'},
    downloads: [
      {os: 'mac', arch: 'Universal', pattern: /^PostPin-Desktop-.+-universal\.dmg$/},
      {os: 'windows', arch: 'x64', cpu: 'x64', pattern: /^PostPin-Desktop-.+-x64\.exe$/},
      {os: 'windows', arch: 'ARM64', cpu: 'arm64', pattern: /^PostPin-Desktop-.+-arm64\.exe$/},
      // x64 only. The AppImage runs on any distribution; deb and rpm install like other packages
      {os: 'linux', arch: 'AppImage', cpu: 'x64', pattern: /^PostPin-Desktop-.+-x86_64\.AppImage$/},
      {os: 'linux', arch: '.deb', cpu: 'x64', alternative: true, pattern: /^PostPin-Desktop-.+-amd64\.deb$/},
      {os: 'linux', arch: '.rpm', cpu: 'x64', alternative: true, pattern: /^PostPin-Desktop-.+-x86_64\.rpm$/},
    ],
  },
} satisfies Record<string, Product>;

// The video programs first, then the audio ones; in each, the professional programs first and
// the ArtCraft apps after them.
export const PROGRAMS = [
  {id: 'resolve', name: 'DaVinci Resolve', vendor: 'Blackmagic Design', icon: '/img/hosts/davinci-resolve.png', guide: '/plugins/resolve', product: 'resolve'},
  {id: 'baselight', name: 'Baselight', vendor: 'FilmLight', icon: '/img/hosts/baselight.png', guide: '/plugins/baselight', product: 'desktop', os: ['mac', 'linux']},
  {id: 'premiere', name: 'Premiere Pro', vendor: 'Adobe', icon: '/img/hosts/premiere-pro.png', guide: '/plugins/premiere', product: 'premiere'},
  {id: 'aftereffects', name: 'After Effects', vendor: 'Adobe', icon: '/img/hosts/after-effects.png', guide: '/plugins/aftereffects', product: 'aftereffects'},
  {id: 'effectcraft', name: 'EffectCraft', vendor: 'ArtCraft', icon: '/img/hosts/effectcraft.png', guide: '/plugins/effectcraft', product: 'desktop', os: ['mac', 'windows']},
  {id: 'filmcraft', name: 'FilmCraft', vendor: 'ArtCraft', icon: '/img/hosts/filmcraft.png', guide: '/plugins/filmcraft', product: 'desktop', os: ['mac', 'windows', 'linux']},
  {id: 'protools', name: 'Pro Tools', vendor: 'Avid', icon: '/img/hosts/pro-tools.png', guide: '/plugins/protools', product: 'desktop', os: ['mac', 'windows']},
  {id: 'reaper', name: 'REAPER', vendor: 'Cockos', icon: '/img/hosts/reaper.png', guide: '/plugins/reaper', product: 'desktop', os: ['mac', 'windows', 'linux']},
  {id: 'soundcraft', name: 'SoundCraft', vendor: 'ArtCraft', icon: '/img/hosts/soundcraft.png', guide: '/plugins/soundcraft', product: 'desktop', os: ['mac', 'windows']},
] as const satisfies readonly Program[];

export type ProgramId = (typeof PROGRAMS)[number]['id'];

export const SERVER: Product = {
  id: 'server',
  name: 'PostPin Server',
  description: 'Docker Compose setup for running PostPin yourself',
  icon: {name: 'docker'},
  // the setup script downloads compose.yml and env.example itself
  downloads: [],
  link: {label: 'Installation guide', to: '/self-hosting/installation', release: /^compose\.yml$/},
};

// The headless remote worker (packages/worker in the main repo, the release's worker-binary job):
// postpin-worker-<os>-<arch>.tar.gz, .zip on Windows. Shown under Server, once a release has it.
export const WORKER: Product = {
  id: 'worker',
  name: 'postpin-worker',
  description: 'Remote worker that processes uploads on another machine, with its graphics card',
  icon: {name: 'chip'},
  downloads: [
    {os: 'mac', arch: 'Apple silicon', cpu: 'arm64', pattern: /^postpin-worker-macos-arm64\.tar\.gz$/},
    // the browser doesn't tell an Intel Mac apart: Apple silicon is the one highlighted
    {os: 'mac', arch: 'Intel', cpu: 'x64', alternative: true, pattern: /^postpin-worker-macos-x64\.tar\.gz$/},
    {os: 'windows', arch: 'x64', cpu: 'x64', pattern: /^postpin-worker-windows-x64\.zip$/},
    {os: 'linux', arch: 'x64', cpu: 'x64', pattern: /^postpin-worker-linux-x64\.tar\.gz$/},
    {os: 'linux', arch: 'ARM64', cpu: 'arm64', pattern: /^postpin-worker-linux-arm64\.tar\.gz$/},
  ],
  guide: {label: 'Remote workers guide', to: '/self-hosting/workers'},
  extra: {label: 'Docker image', meta: 'Linux · x64, ARM64', icon: 'docker', to: '/self-hosting/workers#the-worker-image'},
  collapse: true,
};

export const OS_LABEL: Record<Os, string> = {mac: 'macOS', windows: 'Windows', linux: 'Linux'};
export const OS_ICON: Record<Os, IconName> = {mac: 'apple', windows: 'windows', linux: 'linux'};
