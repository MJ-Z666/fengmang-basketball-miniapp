export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '试课约课' })
  : { navigationBarTitleText: '试课约课' }