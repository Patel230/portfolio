module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  // 'prettier' must come last: it turns off ESLint formatting rules that conflict
  // with Prettier (e.g. vue/max-attributes-per-line), so the two don't fight.
  extends: ['eslint:recommended', 'plugin:vue/vue3-recommended', 'prettier'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: ['vue'],
  rules: {
    'vue/multi-word-component-names': 'off',
    'array-callback-return': 'error',
    eqeqeq: ['error', 'always', { null: 'ignore' }],
    'no-self-compare': 'error',
    'no-unused-expressions': 'error',
    'no-unused-vars': 'error',
    'no-var': 'error',
    'prefer-const': 'error',
    'vue/component-api-style': ['error', ['script-setup']],
    'vue/no-undef-components': ['error', { ignorePatterns: ['router-link', 'router-view'] }],
    'vue/no-unused-properties': 'error',
    'vue/no-unused-refs': 'error',
    'vue/no-unused-vars': 'error',
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off'
  },
  // Runs before the app, on whatever browser asks for the page
  overrides: [{ files: 'public/theme-init.js', rules: { 'no-var': 'off' } }],
  globals: {
    defineProps: 'readonly',
    defineEmits: 'readonly',
    defineExpose: 'readonly',
    withDefaults: 'readonly',
    __APP_VERSION__: 'readonly',
    __BUILD_DATE__: 'readonly'
  }
}
