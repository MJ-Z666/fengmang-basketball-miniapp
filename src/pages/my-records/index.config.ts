export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '我的报名记录' })
  : { navigationBarTitleText: '我的报名记录' }