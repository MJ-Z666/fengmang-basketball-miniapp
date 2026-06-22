export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '比赛报名' })
  : { navigationBarTitleText: '比赛报名' }