import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Video, Sparkles, Dumbbell, ExternalLink } from 'lucide-react-taro'
import { Badge } from '@/components/ui/badge'

// 精彩瞬间视频列表（占位图）
const highlightsVideos = [
  { id: 1, title: '锋芒杯决赛精彩集锦', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间1', date: '2024-06-15' },
  { id: 2, title: '学员扣篮精彩时刻', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间2', date: '2024-06-10' },
  { id: 3, title: '团队配合精彩进球', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间3', date: '2024-06-05' },
  { id: 4, title: '年度最佳进球合集', cover: 'https://placehold.co/300x200/333333/FF6B00?text=精彩瞬间4', date: '2024-05-28' }
]

// 训练视频列表（占位图）
const trainingVideos = [
  { id: 1, title: '基础运球训练教程', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练1', date: '2024-06-20', category: '基础' },
  { id: 2, title: '投篮姿势纠正训练', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练2', date: '2024-06-18', category: '技巧' },
  { id: 3, title: '防守步伐专项训练', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练3', date: '2024-06-15', category: '进阶' },
  { id: 4, title: '体能训练完整流程', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练4', date: '2024-06-12', category: '体能' }
]

const VideoPage = () => {
  const douyinId = '65929759996'

  const handleOpenDouyin = () => {
    // 提示用户跳转抖音
    Taro.showModal({
      title: '跳转抖音',
      content: `即将跳转到抖音号：${douyinId}，观看更多精彩视频`,
      success: (res) => {
        if (res.confirm) {
          // 小程序中跳转抖音
          Taro.navigateTo({
            url: `/pages/video-highlights/index?douyinId=${douyinId}`
          })
        }
      }
    })
  }

  const handleNavigateToHighlights = () => {
    Taro.navigateTo({ url: '/pages/video-highlights/index' })
  }

  const handleNavigateToTraining = () => {
    Taro.navigateTo({ url: '/pages/video-training/index' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-4">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-white">精彩视频</Text>
        <Text className="block text-sm text-gray-400 mt-1">更多精彩内容请关注抖音号：{douyinId}</Text>
      </View>

      {/* 精彩瞬间板块 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <View className="flex flex-row items-center justify-between mb-3">
            <View className="flex flex-row items-center">
              <Sparkles size={20} color="#FF6B00" />
              <Text className="block text-lg font-semibold text-white ml-2">精彩瞬间</Text>
            </View>
            <View className="flex flex-row items-center" onClick={handleNavigateToHighlights}>
              <Text className="text-sm text-[#FF6B00]">查看更多</Text>
              <ExternalLink size={16} color="#FF6B00" />
            </View>
          </View>

          <View className="grid grid-cols-2 gap-3">
            {highlightsVideos.slice(0, 4).map((video) => (
              <View key={video.id} className="bg-[#1A1A1A] rounded-lg overflow-hidden" onClick={handleOpenDouyin}>
                <Image className="w-full h-24" src={video.cover} mode="aspectFill" />
                <View className="p-2">
                  <Text className="block text-sm text-white truncate">{video.title}</Text>
                  <Text className="block text-xs text-gray-400">{video.date}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* 训练视频板块 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <View className="flex flex-row items-center justify-between mb-3">
            <View className="flex flex-row items-center">
              <Dumbbell size={20} color="#FF6B00" />
              <Text className="block text-lg font-semibold text-white ml-2">训练视频</Text>
            </View>
            <View className="flex flex-row items-center" onClick={handleNavigateToTraining}>
              <Text className="text-sm text-[#FF6B00]">查看更多</Text>
              <ExternalLink size={16} color="#FF6B00" />
            </View>
          </View>

          <View className="grid grid-cols-2 gap-3">
            {trainingVideos.slice(0, 4).map((video) => (
              <View key={video.id} className="bg-[#1A1A1A] rounded-lg overflow-hidden" onClick={handleOpenDouyin}>
                <Image className="w-full h-24" src={video.cover} mode="aspectFill" />
                <View className="p-2">
                  <View className="flex flex-row items-center justify-between">
                    <Text className="block text-sm text-white truncate">{video.title}</Text>
                    <Badge className="bg-[#FF6B00] text-xs">{video.category}</Badge>
                  </View>
                  <Text className="block text-xs text-gray-400 mt-1">{video.date}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* 抖音号提示 */}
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

export default VideoPage