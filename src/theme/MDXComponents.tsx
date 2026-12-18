// Makes shared components available in every doc and page without an import
import MDXComponents from '@theme-original/MDXComponents';
import PluginCompatibility from '@site/src/components/PluginCompatibility';
import Screenshot from '@site/src/components/Screenshot';
import PluginScreenshot from '@site/src/components/PluginScreenshot';
import Email from '@site/src/components/Email';

export default {
  ...MDXComponents,
  PluginCompatibility,
  Screenshot,
  PluginScreenshot,
  Email,
};
