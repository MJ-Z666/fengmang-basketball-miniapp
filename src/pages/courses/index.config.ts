export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '青训简介' })
  : { navigationBarTitleText: '青训简介' }