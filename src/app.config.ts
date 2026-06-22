export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/venue/index',
    'pages/video/index',
    'pages/profile/index',
    'pages/trial-booking/index',
    'pages/competition-register/index',
    'pages/my-records/index',
    'pages/honors/index',
    'pages/activities/index',
    'pages/courses/index',
    'pages/venue-detail/index',
    'pages/video-highlights/index',
    'pages/video-training/index'
  ],
  window: {
    backgroundTextStyle: 'dark',
    navigationBarBackgroundColor: '#1A1A1A',
    navigationBarTitleText: '锋芒篮球中心',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#999999',
    selectedColor: '#FF6B00',
    backgroundColor: '#1A1A1A',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: './assets/tabbar/house.png',
        selectedIconPath: './assets/tabbar/house-active.png'
      },
      {
        pagePath: 'pages/venue/index',
        text: '场馆',
        iconPath: './assets/tabbar/building.png',
        selectedIconPath: './assets/tabbar/building-active.png'
      },
      {
        pagePath: 'pages/video/index',
        text: '视频',
        iconPath: './assets/tabbar/video.png',
        selectedIconPath: './assets/tabbar/video-active.png'
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
        iconPath: './assets/tabbar/user.png',
        selectedIconPath: './assets/tabbar/user-active.png'
      }
    ]
  }
})