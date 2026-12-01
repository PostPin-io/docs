import type {ReactNode} from 'react';
import StructuredData from '@theme-original/DocBreadcrumbs/StructuredData';
import type StructuredDataType from '@theme/DocBreadcrumbs/StructuredData';
import type {WrapperProps} from '@docusaurus/types';

type Props = WrapperProps<typeof StructuredDataType>;

// A doc that's in no sidebar (the download page) has no breadcrumbs, and Docusaurus still emits a
// BreadcrumbList without items. Google Search Console flags that as an error ("itemListElement"
// missing), so such a page gets no breadcrumb data at all.
export default function StructuredDataWrapper(props: Props): ReactNode {
  if (props.breadcrumbs.length === 0) return null;
  return <StructuredData {...props} />;
}
