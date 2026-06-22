export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '课程介绍' })
  : { navigationBarTitleText: '课程介绍' }