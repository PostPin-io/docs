import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';

/**
 * A PostPin Desktop screenshot from static/img/screenshots/plugins, in the variant matching the
 * docs' light/dark theme: `<name>.png` and `<name>-dark.png`. PostPin Desktop follows the
 * system's theme; the plugins are always dark and stay plain Markdown images.
 *
 *   <PluginScreenshot name="protools-main" alt="PostPin Desktop with Pro Tools" />
 */
export default function PluginScreenshot({name, alt}: {name: string; alt: string}): ReactNode {
  const light = useBaseUrl(`/img/screenshots/plugins/${name}.png`);
  const dark = useBaseUrl(`/img/screenshots/plugins/${name}-dark.png`);
  return <ThemedImage alt={alt} sources={{light, dark}} />;
}
