export default {
  paths: [
    {
      name: 'lodash',
      message: "Import specific methods from `lodash`. e.g. `import map from 'lodash/map'`",
    },
    {
      name: 'lodash-es',
      importNames: ['default'],
      message: "Import specific methods from `lodash-es`. e.g. `import { map } from 'lodash-es'`",
    },
    {
      name: 'carbon-components-react',
      message: "Import from `@carbon/react` directly. e.g. `import { Toggle } from '@carbon/react'`",
    },
    {
      name: '@carbon/icons-react',
      message: "Import from `@carbon/react/icons`. e.g. `import { ChevronUp } from '@carbon/react/icons'`",
    },
    {
      name: 'swr',
      importNames: ['mutate'],
      message:
        "Use `mutate` from `useSWRConfig()`. The global `mutate` targets SWR's default cache, which O3 components don't read from. e.g. `const { mutate } = useSWRConfig()`",
    },
  ],
};
