export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '训练视频' })
  : { navigationBarTitleText: '训练视频' }