import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

// Typecheck (tsc) already runs in CI; this adds the standard TypeScript rules and the React hooks rules.
export default tseslint.config(
  { ignores: ['dist', 'preview', 'node_modules', 'public'] },
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    // rules-of-hooks and exhaustive-deps stay on. These three only prepare code for the React Compiler,
    // which this site does not use; the patterns they flag (Date.now in a ref, prop-to-state sync) work fine.
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/refs': 'off',
    },
  },
);
