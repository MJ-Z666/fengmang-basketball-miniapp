import { View, Text, Image, ScrollView } from '@tarojs/components'

const HonorsPage = () => {
  return (
    <ScrollView className="min-h-screen bg-[#1A1A1A] p-4" scrollY>
      {/* 冠军照片 */}
      <View className="mb-8">
        <Image 
          className="w-full rounded-lg shadow-lg"
          src="https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/honors/champion-photo_e78eafec.jpg?sign=1784994260-72a703670a-0-6450ffcfe8aab2219a3c401630816f821b1de9956eed8690508c040a25aa4543"
          mode="widthFix"
        />
        <View className="mt-4 text-center">
          <Text className="block text-lg font-bold text-[#FF6B00]">
            2025年河北省青少年篮球锦标赛（丙组）
          </Text>
          <Text className="block text-lg font-bold text-[#FF6B00] mt-1">
            冠军
          </Text>
        </View>
      </View>

      {/* 体育局贺信 */}
      <View className="mb-8 flex flex-col items-center">
        <Image 
          className="rounded-lg shadow-lg"
          style={{ width: '90%', maxWidth: '450px' }}
          src="https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/honors/sports-bureau-letter_e7164623.jpg?sign=1784994502-a6f5507174-0-8b36dcd46eacd7249f01d887f6fab0aaa0c874e83559eced6eafe717206421f8"
          mode="widthFix"
        />
        <View className="mt-4 text-center">
          <Text className="block text-lg font-bold text-[#FF6B00]">
            承德市体育局贺信
          </Text>
        </View>
      </View>

      {/* 承德市篮协贺信 */}
      <View className="mb-8 flex flex-col items-center">
        <Image 
          className="rounded-lg shadow-lg"
          style={{ width: '90%', maxWidth: '450px' }}
          src="https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/honors/basketball-assoc-letter_02066161.jpg?sign=1784994503-209554683f-0-6f65ceaae80eedd903ecbda72ec88235f74005521831f54aafb52af6d8a6d761"
          mode="widthFix"
        />
        <View className="mt-4 text-center">
          <Text className="block text-lg font-bold text-[#FF6B00]">
            承德市篮球协会贺信
          </Text>
        </View>
      </View>
    </ScrollView>
  )
}

export default HonorsPage