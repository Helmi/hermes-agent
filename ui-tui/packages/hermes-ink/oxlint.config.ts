import { defineConfig, type OxlintConfig } from 'oxlint'

import { createSharedConfig } from '../../../oxlint.config.shared.mts'

const config: OxlintConfig = createSharedConfig({
    tsRules: {
      'typescript/await-thenable': 'error',
      'typescript/consistent-type-imports': 'off',
      'no-constant-condition': 'off',
      'no-empty': 'off',
      'no-redeclare': 'off',
      'react-hooks/exhaustive-deps': 'off'
    }
  })

// oxlint only allows `options` in the root config; carrying it here breaks
// the ui-tui workspace lint, which cascades this config as non-root. The
// ui-tui root config supplies the shared options via cascade, and standalone
// package runs tolerate the defaults (non-type-aware).
delete config.options

export default defineConfig(config)
