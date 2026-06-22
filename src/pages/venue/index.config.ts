export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '场馆' })
  : { navigationBarTitleText: '场馆' }