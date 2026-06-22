import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Sparkles, Video, ExternalLink } from 'lucide-react-taro'

// 精彩瞬间视频列表
const highlightsVideos = [
  { id: 1, title: '锋芒杯决赛精彩集锦', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间1', date: '2024-06-15', views: '1.2万' },
  { id: 2, title: '学员扣篮精彩时刻', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间2', date: '2024-06-10', views: '8.5千' },
  { id: 3, title: '团队配合精彩进球', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间3', date: '2024-06-05', views: '6.3千' },
  { id: 4, title: '年度最佳进球合集', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间4', date: '2024-05-28', views: '2.1万' },
  { id: 5, title: '暑期训练营回顾', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间5', date: '2024-05-20', views: '5.6千' },
  { id: 6, title: '叶哥教练技术展示', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间6', date: '2024-05-15', views: '9.2千' }
]

const VideoHighlightsPage = () => {
  const douyinId = '65929759996'

  const handleOpenDouyin = () => {
    Taro.showModal({
      title: '跳转抖音',
      content: `即将跳转到抖音号：${douyinId}，观看更多精彩视频`,
      success: (res) => {
        if (res.confirm) {
          // H5端直接复制抖音号
          Taro.setClipboardData({ data: douyinId })
          Taro.showToast({ title: '抖音号已复制', icon: 'success' })
        }
      }
    })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-4">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <View className="flex flex-row items-center justify-between">
          <View className="flex flex-row items-center">
            <Sparkles size={24} color="#FF6B00" />
            <Text className="block text-xl font-bold text-white ml-2">精彩瞬间</Text>
          </View>
          <View className="flex flex-row items-center" onClick={handleOpenDouyin}>
            <Text className="text-sm text-[#FF6B00]">抖音号：{douyinId}</Text>
            <ExternalLink size={16} color="#FF6B00" />
          </View>
        </View>
        <Text className="block text-sm text-gray-400 mt-1">记录锋芒篮球中心的精彩时刻</Text>
      </View>

      {/* 视频列表 */}
      <View className="px-4 mt-4">
        <View className="grid grid-cols-2 gap-3">
          {highlightsVideos.map((video) => (
            <View key={video.id} className="bg-[#333333] rounded-lg overflow-hidden" onClick={handleOpenDouyin}>
              <Image className="w-full h-24" src={video.cover} mode="aspectFill" />
              <View className="p-2">
                <Text className="block text-sm text-white truncate">{video.title}</Text>
                <View className="flex flex-row items-center justify-between mt-1">
                  <Text className="block text-xs text-gray-400">{video.date}</Text>
                  <View className="flex flex-row items-center">
                    <Video size={12} color="#FF6B00" />
                    <Text className="block text-xs text-gray-400 ml-1">{video.views}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 抖音入口 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4 flex flex-row items-center justify-between" onClick={handleOpenDouyin}>
          <View className="flex flex-row items-center">
            <Video size={24} color="#FF6B00" />
            <View className="ml-3">
              <Text className="block text-white font-semibold">关注抖音号</Text>
              <Text className="block text-sm text-gray-400">{douyinId}</Text>
            </View>
          </View>
          <ExternalLink size={20} color="#FF6B00" />
        </View>
      </View>
    </View>
  )
}

export default VideoHighlightsPage