export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '精彩瞬间' })
  : { navigationBarTitleText: '精彩瞬间' }