export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '视频' })
  : { navigationBarTitleText: '视频' }