import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { ExternalLink } from 'lucide-react-taro'

const VideoTrainingPage = () => {
  const douyinId = '42993984224'

  const handleCopyDouyinId = () => {
    Taro.setClipboardData({ data: douyinId })
    Taro.showToast({ title: '抖音号已复制', icon: 'success' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] flex flex-col items-center justify-center px-4">
      {/* 抖音二维码 */}
      <View className="bg-[#333333] rounded-lg p-6 w-full max-w-sm">
        <View className="flex flex-row items-center justify-center mb-4">
          <Text className="block text-white font-semibold text-lg">扫码关注抖音号</Text>
        </View>
        <View className="flex items-center justify-center">
          <Image 
            className="w-56 h-56 rounded-lg"
            src="https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/video/douyin-qr_0f9ec2c4.jpg?sign=1784993784-e2ecb929b0-0-d74e071f725598b7878486a4ddfe9624289d1b4f8e179fa7a3ae8a17af6bae7b"
            mode="aspectFit"
          />
        </View>
        <View className="flex flex-row items-center justify-center mt-4">
          <Text className="block text-sm text-gray-400">抖音号：</Text>
          <Text className="block text-sm text-[#FF6B00] font-semibold">{douyinId}</Text>
        </View>
        <View className="flex flex-row items-center justify-center mt-3" onClick={handleCopyDouyinId}>
          <Text className="block text-xs text-gray-500">点击复制抖音号</Text>
          <ExternalLink size={14} color="#FF6B00" className="ml-1" />
        </View>
      </View>
    </View>
  )
}

export default VideoTrainingPage