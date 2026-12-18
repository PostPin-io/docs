import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {PROGRAMS, type ProgramId} from '../Downloads/products';
import {features, support, type Availability} from './features';
import styles from './styles.module.css';

const statuses = [
  {value: true, label: 'Supported', style: styles.yes},
  {value: 'dev', label: 'Development build only', style: styles.dev},
  {value: false, label: 'Not supported', style: styles.no},
] as const;

function Status({value, decorative}: {value: Availability; decorative?: boolean}) {
  const status = statuses.find((item) => item.value === value)!;
  return (
    <svg
      role="img"
      aria-hidden={decorative}
      aria-label={status.label}
      className={status.style}
      width="18" height="18" viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {value === 'dev' && <circle cx="10" cy="10" r="9" strokeWidth="1.3" />}
      <path d={value === 'dev' ? 'M5.5 10l3 3 6-6' : value ? 'M3 10l5 5 9-10' : 'M5 10h10'} />
    </svg>
  );
}

function Comparison() {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <>
      <div className={styles.scroll} role="region" aria-label="Compare plugin features" tabIndex={0}>
        <table className={styles.matrix} aria-label="Plugin compatibility">
          <thead>
            <tr>
              <th scope="col">Program</th>
              {features.map(({id, short, label}) => (
                <th scope="col" key={id} title={label}>{short}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROGRAMS.map(({id, guide, icon, name}) => (
              <tr key={id}>
                <th scope="row">
                  <Link to={guide}>
                    <img src={withBaseUrl(icon)} alt="" width="22" height="22" />
                    {name}
                  </Link>
                </th>
                {features.map((feature) => (
                  <td key={feature.id}><Status value={support[id][feature.id]} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.legend}>
        {statuses.map(({value, label}) => (
          <span key={label}><Status value={value} decorative /> {label}</span>
        ))}
      </div>
    </>
  );
}

export default function PluginCompatibility({program}: {program?: ProgramId}) {
  if (program === undefined) return <Comparison />;
  // MDX props aren't checked by tsc. Fail the docs build on a misspelled program.
  if (!Object.hasOwn(support, program)) throw new Error(`Unknown plugin program: ${program}`);
  return (
    <div className={styles.summary}>
      <div className={styles.groups}>
        {statuses.map(({value, label}) => {
          const items = features.filter(({id}) => support[program][id] === value);
          if (!items.length) return null;
          return (
            <div key={label}>
              <strong><Status value={value} decorative /> {label}</strong>
              <ul>
                {items.map(({id, label}) => <li key={id}>{label}</li>)}
              </ul>
            </div>
          );
        })}
      </div>
      <Link to="/plugins#plugin-compatibility">Compare all plugins →</Link>
    </div>
  );
}
