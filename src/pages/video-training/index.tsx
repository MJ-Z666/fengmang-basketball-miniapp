import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Dumbbell, Video, ExternalLink } from 'lucide-react-taro'
import { Badge } from '@/components/ui/badge'

// 训练视频列表
const trainingVideos = [
  { id: 1, title: '基础运球训练教程', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练1', date: '2024-06-20', category: '基础', views: '5.6千' },
  { id: 2, title: '投篮姿势纠正训练', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练2', date: '2024-06-18', category: '技巧', views: '4.2千' },
  { id: 3, title: '防守步伐专项训练', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练3', date: '2024-06-15', category: '进阶', views: '3.8千' },
  { id: 4, title: '体能训练完整流程', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练4', date: '2024-06-12', category: '体能', views: '6.1千' },
  { id: 5, title: '传球技巧进阶训练', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练5', date: '2024-06-08', category: '技巧', views: '3.5千' },
  { id: 6, title: '青少年篮球启蒙训练', cover: 'https://placehold.co/300x200/333333/FF6B00?text=训练6', date: '2024-06-05', category: '基础', views: '7.2千' }
]

const VideoTrainingPage = () => {
  const douyinId = '65929759996'

  const handleOpenDouyin = () => {
    Taro.showModal({
      title: '跳转抖音',
      content: `即将跳转到抖音号：${douyinId}，观看更多训练视频`,
      success: (res) => {
        if (res.confirm) {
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
            <Dumbbell size={24} color="#FF6B00" />
            <Text className="block text-xl font-bold text-white ml-2">训练视频</Text>
          </View>
          <View className="flex flex-row items-center" onClick={handleOpenDouyin}>
            <Text className="text-sm text-[#FF6B00]">抖音号：{douyinId}</Text>
            <ExternalLink size={16} color="#FF6B00" />
          </View>
        </View>
        <Text className="block text-sm text-gray-400 mt-1">专业篮球训练教程，提升你的篮球技能</Text>
      </View>

      {/* 视频列表 */}
      <View className="px-4 mt-4">
        <View className="grid grid-cols-2 gap-3">
          {trainingVideos.map((video) => (
            <View key={video.id} className="bg-[#333333] rounded-lg overflow-hidden" onClick={handleOpenDouyin}>
              <Image className="w-full h-24" src={video.cover} mode="aspectFill" />
              <View className="p-2">
                <View className="flex flex-row items-center justify-between mb-1">
                  <Text className="block text-sm text-white truncate">{video.title}</Text>
                  <Badge className="bg-[#FF6B00] text-xs">{video.category}</Badge>
                </View>
                <View className="flex flex-row items-center justify-between">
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

export default VideoTrainingPage