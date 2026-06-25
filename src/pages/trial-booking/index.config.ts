export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '试训预约' })
  : { navigationBarTitleText: '试训预约' }