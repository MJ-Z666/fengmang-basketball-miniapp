export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '场馆介绍' })
  : { navigationBarTitleText: '场馆介绍' }