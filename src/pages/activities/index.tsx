import { View, Text } from '@tarojs/components'

export default function ActivitiesPage() {
  return (
    <View className="min-h-screen bg-[#1A1A1A] flex flex-col items-center justify-center p-8">
      <Text className="block text-2xl font-bold text-white mb-4">近期活动</Text>
      <Text className="block text-lg text-gray-400">敬请期待！</Text>
    </View>
  )
}