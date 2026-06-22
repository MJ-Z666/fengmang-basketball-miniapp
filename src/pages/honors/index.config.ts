export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '荣誉墙' })
  : { navigationBarTitleText: '荣誉墙' }