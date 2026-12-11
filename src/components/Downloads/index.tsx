import {useEffect, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useBaseUrl, {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import {Icon} from './icons';
import {OS_ICON, OS_LABEL, PRODUCTS, PROGRAMS, SERVER, WORKER, type Download, type Os, type Product, type Program} from './products';
import styles from './styles.module.css';

const REPO = 'PostPin-io/postpin';
const RELEASES = `https://github.com/${REPO}/releases`;

type Asset = {name: string; size: number; browser_download_url: string};
type Release = {tag_name: string; prerelease: boolean; draft: boolean; html_url: string; assets: Asset[]};
type Found = {release: Release; asset: Asset};

/** The newest stable release with a matching asset, or the newest pre-release if no stable one has it. */
function find(releases: Release[], pattern: RegExp): Found | null {
  const withAsset = releases
    .filter((r) => !r.draft)
    .map((release) => ({release, asset: release.assets.find((a) => pattern.test(a.name))}))
    .filter((f): f is Found => !!f.asset);
  return withAsset.find((f) => !f.release.prerelease) ?? withAsset[0] ?? null;
}

// GitHub allows 60 unauthenticated API requests per hour and IP, which a team behind one office
// IP can use up. A short per-browser cache keeps reloads from counting.
const CACHE_KEY = 'postpin-docs-releases';
const CACHE_MS = 10 * 60 * 1000;

function readCache(): Release[] | null {
  try {
    const entry = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null');
    return entry && Date.now() - entry.at < CACHE_MS ? entry.releases : null;
  } catch {
    return null;
  }
}

function writeCache(releases: Release[]) {
  try {
    // only the fields the page uses, the full response is a few hundred KB
    const slim = releases.map(({tag_name, prerelease, draft, html_url, assets}) => ({
      tag_name,
      prerelease,
      draft,
      html_url,
      assets: assets.map(({name, size, browser_download_url}) => ({name, size, browser_download_url})),
    }));
    localStorage.setItem(CACHE_KEY, JSON.stringify({at: Date.now(), releases: slim}));
  } catch {
    // storage full or blocked: just don't cache
  }
}

type Platform = {os: Os | null; cpu: 'x64' | 'arm64' | null};

/** Best guess of the visitor's OS and CPU, to highlight the matching download. */
function detectPlatform(): Platform {
  const nav = navigator as Navigator & {userAgentData?: {platform?: string}};
  // the first source that says anything; mixing them lets a stale one win
  const text = (nav.userAgentData?.platform || navigator.userAgent || navigator.platform).toLowerCase();
  // Android and ChromeOS say Linux too, but can't run the Linux build
  const os: Os | null = /mac/.test(text)
    ? 'mac'
    : /win/.test(text)
      ? 'windows'
      : /linux/.test(text) && !/android|cros/.test(text)
        ? 'linux'
        : null;
  const cpu = /arm|aarch64/.test(text) ? 'arm64' : os === 'windows' ? 'x64' : null;
  return {os, cpu};
}

const osesOf = (d: Download): Os[] => (Array.isArray(d.os) ? d.os : [d.os]);
const isMine = (d: Download, p: Platform) =>
  !d.label && !d.alternative && !!p.os && osesOf(d).includes(p.os) && (!d.cpu || !p.cpu || d.cpu === p.cpu);
/** "macOS · Universal", or "macOS & Windows" for a file that works on both */
const buttonLabel = (d: Download) =>
  d.label ?? [osesOf(d).map((os) => OS_LABEL[os]).join(' & '), d.arch].filter(Boolean).join(' · ');
const megabytes = (bytes: number) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${Math.round(bytes / 1e6)} MB`);

function ProductIcon({product}: {product: Product}) {
  const src = useBaseUrl('src' in product.icon ? product.icon.src : '/');
  if ('src' in product.icon) return <img src={src} alt="" className={styles.productIcon} />;
  return <Icon name={product.icon.name} className={clsx(styles.productIcon, styles.mono)} />;
}

function ProductRow({
  product,
  program,
  releases,
  platform,
}: {
  product: Product;
  /** the program it was chosen for: names it in the description, links its install guide */
  program?: Program;
  releases: Release[];
  platform: Platform;
}) {
  const downloads = product.downloads
    // PostPin Desktop runs on Linux, Pro Tools doesn't: only the OSes of the chosen program
    .filter((d) => !program?.os || osesOf(d).some((os) => program.os!.includes(os)))
    .map((d) => ({d, found: find(releases, d.pattern)}))
    .filter((x): x is {d: Download; found: Found} => !!x.found)
    // the visitor's platform, highlighted, goes last: next to the edge, like a primary button
    .sort((a, b) => Number(isMine(a.d, platform)) - Number(isMine(b.d, platform)));
  const [expanded, setExpanded] = useState(false);
  // only collapse when the visitor's own download is there to show
  const collapsed = !!product.collapse && !expanded && downloads.some(({d}) => isMine(d, platform));
  const shown = collapsed ? downloads.filter(({d}) => isMine(d, platform)) : downloads;
  // all downloads of a product normally come from the same release
  const release = product.link
    ? find(releases, product.link.release)?.release
    : downloads[0]?.found.release;

  return (
    <div className={styles.product}>
      <div className={styles.info}>
        <ProductIcon product={product} />
        <div>
          <div className={styles.name}>{product.name}</div>
          <div className={styles.description}>
            {product.description.replace('{program}', program?.name ?? 'your editor')}
          </div>
          <div className={styles.version}>
            {release ? (
              <>
                <a href={release.html_url}>{release.tag_name}</a>
                {release.prerelease && <span className={styles.badge}>Pre-release</span>}
              </>
            ) : (
              'Not released yet'
            )}
            {program && (
              <>
                {' · '}
                <Link to={program.guide}>Install guide for {program.name}</Link>
              </>
            )}
            {product.guide && (
              <>
                {' · '}
                <Link to={product.guide.to}>{product.guide.label}</Link>
              </>
            )}
          </div>
        </div>
      </div>
      <div className={styles.buttons}>
        {product.link && (
          <Link to={product.link.to} className={clsx(styles.button, styles.linkButton)}>
            {product.link.label}
          </Link>
        )}
        {product.extra && (
          <Link to={product.extra.to} className={styles.button}>
            <Icon name={product.extra.icon} className={styles.osIcon} />
            <span className={styles.buttonText}>
              <span className={styles.buttonLabel}>{product.extra.label}</span>
              <span className={styles.buttonMeta}>{product.extra.meta}</span>
            </span>
          </Link>
        )}
        {collapsed && (
          <button type="button" className={clsx(styles.button, styles.linkButton)} onClick={() => setExpanded(true)}>
            Other platforms
          </button>
        )}
        {shown.map(({d, found}) => (
          <a
            key={d.pattern.source}
            href={found.asset.browser_download_url}
            className={clsx(styles.button, isMine(d, platform) && styles.mine)}>
            {osesOf(d).map((os) => (
              <Icon key={os} name={OS_ICON[os]} className={styles.osIcon} />
            ))}
            <span className={styles.buttonText}>
              <span className={styles.buttonLabel}>{buttonLabel(d)}</span>
              <span className={styles.buttonMeta}>{megabytes(found.asset.size)}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

const PARAM = 'program';
/** chosen when the URL names none, or one that doesn't exist */
const DEFAULT_PROGRAM = 'resolve';

/** The program tiles, then the downloads for the chosen one. The choice is in the URL. */
function ProgramPicker({releases, platform}: {releases: Release[]; platform: Platform}) {
  const {withBaseUrl} = useBaseUrlUtils();
  const location = useLocation();
  const history = useHistory();
  const id = new URLSearchParams(location.search).get(PARAM) ?? DEFAULT_PROGRAM;
  const chosen = PROGRAMS.find((p) => p.id === id) ?? PROGRAMS.find((p) => p.id === DEFAULT_PROGRAM)!;

  const choose = (program: Program) => {
    const search = new URLSearchParams(location.search);
    search.set(PARAM, program.id);
    // replace, not push: picking another tile shouldn't fill the back button
    history.replace({...location, search: `?${search}`});
  };

  const product = PRODUCTS[chosen.product];
  // the other programs the same download covers, e.g. PostPin Desktop's
  const alsoFor = PROGRAMS.filter((p) => p.product === chosen.product && p !== chosen);

  return (
    <section>
      <h2 className={styles.groupTitle}>Which program do you work in?</h2>
      <div className={styles.programs} role="radiogroup" aria-label="Your editing program">
        {PROGRAMS.map((program) => (
          <button
            key={program.id}
            type="button"
            role="radio"
            aria-checked={program === chosen}
            className={clsx(styles.program, program === chosen && styles.programChosen)}
            onClick={() => choose(program)}>
            <img src={withBaseUrl(program.icon)} alt="" className={styles.programIcon} />
            <span className={styles.programText}>
              <span className={styles.programVendor}>{program.vendor}</span>
              <span>{program.name}</span>
            </span>
          </button>
        ))}
      </div>
      <div className={styles.list}>
        <ProductRow product={product} program={chosen} releases={releases} platform={platform} />
        {alsoFor.length > 0 && (
          <div className={styles.alsoFor}>
            The same app also works with {listOf(alsoFor.map((p) => p.name))}.
          </div>
        )}
      </div>
    </section>
  );
}

/** "A, B and C" */
const listOf = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

export default function Downloads(): ReactNode {
  const [releases, setReleases] = useState<Release[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [platform, setPlatform] = useState<Platform>({os: null, cpu: null});

  useEffect(() => {
    setPlatform(detectPlatform());
    const cached = readCache();
    if (cached) {
      setReleases(cached);
      return;
    }
    fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
      headers: {Accept: 'application/vnd.github+json'},
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: Release[]) => {
        writeCache(data);
        setReleases(data);
      })
      .catch(() => setFailed(true));
  }, []);

  if (failed) {
    return (
      <p>
        The download list couldn't be loaded from GitHub. Get the files from the{' '}
        <a href={RELEASES}>GitHub Releases page</a>.
      </p>
    );
  }

  // Everything appears at once when the releases are in, so buttons don't shift while loading.
  // The placeholder has about the list's height, so the text below doesn't jump either.
  if (!releases) {
    return (
      <div className={clsx(styles.downloads, styles.placeholder)} aria-busy="true">
        Loading downloads…
      </div>
    );
  }

  return (
    <div className={clsx(styles.downloads, styles.appear)}>
      <ProgramPicker releases={releases} platform={platform} />
      <section>
        <h2 className={styles.groupTitle}>Server</h2>
        <div className={styles.list}>
          <ProductRow product={SERVER} releases={releases} platform={platform} />
          {/* hidden until a release has it */}
          {WORKER.downloads.some((d) => find(releases, d.pattern)) && (
            <ProductRow product={WORKER} releases={releases} platform={platform} />
          )}
        </div>
      </section>
    </div>
  );
}
