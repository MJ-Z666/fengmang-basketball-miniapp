import { View, Text, Image } from '@tarojs/components'

const HonorsPage = () => {
  return (
    <View className="min-h-screen bg-[#1A1A1A] flex flex-col items-center justify-center p-8">
      {/* 荣誉照片 */}
      <Image 
        className="w-full max-w-sm rounded-lg shadow-lg"
        src="https://coze-coding-project.tos.coze.site/coze_storage_7654044974438416384/honors/champion-photo_e78eafec.jpg?sign=1784994260-72a703670a-0-6450ffcfe8aab2219a3c401630816f821b1de9956eed8690508c040a25aa4543"
        mode="widthFix"
      />
      
      {/* 荣誉标题 */}
      <View className="mt-6 text-center">
        <Text className="block text-lg font-bold text-[#FF6B00]">
          2025年河北省青少年（丙组）篮球锦标赛冠军
        </Text>
      </View>
    </View>
  )
}

export default HonorsPage