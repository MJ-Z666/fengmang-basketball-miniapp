import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'

const VideoHighlightsPage = () => {
  const douyinId = '42993984224'
  const qrCodeUrl = 'https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/highlights/highlights-qr_0b37553e.jpg?sign=1784994074-71d3eed69d-0-cb8235de5bcc6dcb84b0ade6ccadbaaf0dd03bc324cc36efcaf00d6ff093c670'

  const handleCopyDouyinId = () => {
    Taro.setClipboardData({ data: douyinId })
    Taro.showToast({ title: '抖音号已复制', icon: 'success' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] flex flex-col items-center justify-center px-4 py-8">
      {/* 抖音二维码 */}
      <View className="bg-white rounded-2xl p-4 shadow-lg">
        <Image
          src={qrCodeUrl}
          mode="widthFix"
          className="w-64 rounded-lg"
        />
      </View>

      {/* 抖音号 */}
      <View className="mt-6 text-center" onClick={handleCopyDouyinId}>
        <Text className="block text-lg font-semibold text-white">抖音号</Text>
        <Text className="block text-2xl font-bold text-[#FF6B00] mt-2">{douyinId}</Text>
        <Text className="block text-sm text-gray-400 mt-3">点击复制抖音号</Text>
      </View>
    </View>
  )
}

export default VideoHighlightsPage