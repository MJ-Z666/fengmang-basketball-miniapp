import { View, Text, Image, Swiper, SwiperItem } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Building, Video, User, Trophy, Calendar, Sparkles, Dumbbell, ClipboardList } from 'lucide-react-taro'

// 快捷入口配置
const quickEntries = [
  { id: 'venue', name: '场馆介绍', icon: Building, path: '/pages/venue-detail/index' },
  { id: 'courses', name: '青训简介', icon: Dumbbell, path: '/pages/courses/index' },
  { id: 'trial', name: '试训预约', icon: Calendar, path: '/pages/trial-booking/index' },
  { id: 'honors', name: '荣誉墙', icon: Trophy, path: '/pages/honors/index' },
  { id: 'activities', name: '近期活动', icon: Sparkles, path: '/pages/activities/index' },
  { id: 'highlights', name: '精彩瞬间', icon: Video, path: '/pages/video-highlights/index' },
  { id: 'training', name: '训练视频', icon: Dumbbell, path: '/pages/video-training/index' },
  { id: 'competition', name: '比赛报名', icon: ClipboardList, path: '/pages/competition-register/index' },
  { id: 'profile', name: '个人中心', icon: User, path: '/pages/profile/index' }
]

// 轮播图数据
const bannerList = [
  { id: 1, image: 'https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/banner-home/banner-1_7212c13c.jpg?sign=1784995943-58d0d53175-0-80b636b3e86ff83946384c0f496f75bb36a308be52d3e6cdcf14f7f777c3222a', title: '锋芒篮球中心' },
  { id: 2, image: 'https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/banner-home/banner-2_1305ae45.jpg?sign=1784995943-99e438a8b0-0-a2a4f9572a3e2600e3ad7234f9efaa60c0058220556ab7b850a294c3dccc943c', title: '青训课程' },
  { id: 3, image: 'https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/banner-home/banner-3_8019eabd.jpg?sign=1784995944-fb9bc8cc97-0-5ccb87f20f6adb3479e21a922cfcbcf36d617c6858be7836cfef6b606ee67556', title: '精彩赛事' }
]

const IndexPage = () => {
  const handleEntryClick = (path: string) => {
    // TabBar 页面使用 switchTab，其他页面使用 navigateTo
    if (path.includes('pages/venue/index') || path.includes('pages/video/index') || path.includes('pages/profile/index')) {
      Taro.switchTab({ url: path })
    } else {
      Taro.navigateTo({ url: path })
    }
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A]">
      {/* 轮播图区域 */}
      <View className="w-full">
        <Swiper
          className="w-full h-48"
          autoplay
          interval={3000}
          duration={500}
          circular
          indicatorDots
          indicatorColor="#999999"
          indicatorActiveColor="#FF6B00"
        >
          {bannerList.map((item) => (
            <SwiperItem key={item.id} className="w-full h-full">
              <Image
                className="w-full h-full"
                src={item.image}
                mode="aspectFill"
              />
            </SwiperItem>
          ))}
        </Swiper>
      </View>

      {/* 快捷入口 - 宫格布局 */}
      <View className="px-4 py-6">
        <Text className="block text-xl font-bold text-white mb-4">快捷入口</Text>
        <View className="grid grid-cols-3 gap-4">
          {quickEntries.map((entry) => (
            <View
              key={entry.id}
              className="flex flex-col items-center justify-center p-4 bg-[#333333] rounded-lg active:bg-[#444444]"
              onClick={() => handleEntryClick(entry.path)}
            >
              <entry.icon size={32} color="#FF6B00" />
              <Text className="block text-sm text-white mt-2">{entry.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 底部信息 */}
      <View className="px-4 py-6">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-[#FF6B00] mb-2">联系我们</Text>
          <Text className="block text-sm text-gray-400 mb-1">地址：河北省承德市双桥区红石砬沟建材市场院内</Text>
          <Text className="block text-sm text-gray-400">电话：0314-2521700</Text>
        </View>
      </View>
    </View>
  )
}

export default IndexPage