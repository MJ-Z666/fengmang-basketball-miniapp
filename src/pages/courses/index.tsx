import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Award, Target, Lightbulb } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const CoursesPage = () => {
  const handleNavigateToTrial = () => {
    Taro.navigateTo({ url: '/pages/trial-booking/index' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A]">
      {/* 俱乐部简介 */}
      <View className="p-4">
        <Text className="block text-xl font-bold text-white mb-4">俱乐部简介</Text>
        <Text className="block text-sm text-gray-300 leading-relaxed mb-3">
          承德锋芒青少年篮球俱乐部，是承德市目前唯一一家具备专业资质的青少年篮球俱乐部，2025年承德市体育局授予承德市篮球人才后备基地，2026年与承德县第一中学签订&apos;体教融合&apos;战略合作，被承德县第一中学授予篮球梯队合作单位。
        </Text>
        <Text className="block text-sm text-gray-300 leading-relaxed mb-3">
          俱乐部以&apos;体系化培养&apos;为核心理念，致力于打造承德地区最具专业性的篮球青训平台。
        </Text>
        <Text className="block text-sm text-gray-300 leading-relaxed">
          不同于传统篮球培训班，锋芒拥有完整的青训体系——从兴趣启蒙到竞技提升再到梯队输送，从日常训练到正式赛事，为每一位热爱篮球的青少年提供清晰的成长路径。
        </Text>
      </View>

      {/* 教练团队 */}
      <View className="p-4 bg-[#252525] mx-4 rounded-xl mb-4">
        <View className="flex items-center mb-4">
          <Award size={24} color="#FF6B00" />
          <Text className="block text-lg font-bold text-white ml-2">教练团队</Text>
        </View>
        
        <View className="bg-[#1A1A1A] rounded-lg p-4 mb-3">
          <Text className="block text-base font-bold text-[#FF6B00] mb-2">主教练：张琦</Text>
          <Text className="block text-sm text-gray-300 mb-1">• 国家中级篮球教练员</Text>
          <Text className="block text-sm text-gray-300 mb-1">• 承德市男篮（丙组）主教练</Text>
          <Text className="block text-sm text-gray-300 mb-1">• 承德县第一中学篮球梯队主教练</Text>
          <Text className="block text-sm text-gray-300 mb-1">• 2025年河北省青少年篮球锦标赛（丙组）冠军</Text>
          <Text className="block text-sm text-gray-300">• 2025年获河北省优秀教练员</Text>
        </View>
        
        <Text className="block text-sm text-gray-400 leading-relaxed">
          教练团队具备省级赛事冠军执教经验，坚持&apos;扎实基础，尊重自然生长规律，因材施训&apos;，让每一位学员都能在正规化、系统化的训练环境中成长。
        </Text>
      </View>

      {/* 训练体系 */}
      <View className="p-4">
        <View className="flex items-center mb-4">
          <Target size={24} color="#FF6B00" />
          <Text className="block text-lg font-bold text-white ml-2">训练体系</Text>
        </View>
        
        <Text className="block text-sm text-gray-400 mb-4">俱乐部设有完善的梯队培养体系：</Text>

        {/* 兴趣启蒙班 */}
        <Card className="mb-3 bg-[#252525] border-none">
          <CardContent className="p-4">
            <Text className="block text-base font-bold text-[#FF6B00] mb-2">兴趣启蒙班</Text>
            <Text className="block text-sm text-gray-300 leading-relaxed">
              面向零基础及初级篮球爱好者，以球感培养、基础动作、趣味训练为主，重在激发兴趣、建立运动习惯。
            </Text>
          </CardContent>
        </Card>

        {/* 青训精英营 */}
        <Card className="mb-3 bg-[#252525] border-none">
          <CardContent className="p-4">
            <Text className="block text-base font-bold text-[#FF6B00] mb-2">青训精英营</Text>
            <Text className="block text-sm text-gray-300 leading-relaxed mb-2">
              面向有一定基础、追求竞技水平的队员，训练内容包括：
            </Text>
            <Text className="block text-sm text-gray-300 mb-1">• 体能强化与力量训练</Text>
            <Text className="block text-sm text-gray-300 mb-1">• 个人技术精细化与团队配合</Text>
            <Text className="block text-sm text-gray-300">• 每期结束进行系统评估，出具训练反馈报告</Text>
          </CardContent>
        </Card>

        {/* 校队梯队通道 */}
        <Card className="mb-3 bg-[#252525] border-none">
          <CardContent className="p-4">
            <Text className="block text-base font-bold text-[#FF6B00] mb-2">校队梯队通道</Text>
            <Text className="block text-sm text-gray-300 leading-relaxed">
              表现优秀的队员可进入承德县一中篮球梯队，接受更高水平的训练和文化课学习，让篮球助力孩子成长。
            </Text>
          </CardContent>
        </Card>
      </View>

      {/* 我们的理念 */}
      <View className="p-4 bg-[#252525] mx-4 rounded-xl mb-4">
        <View className="flex items-center mb-4">
          <Lightbulb size={24} color="#FF6B00" />
          <Text className="block text-lg font-bold text-white ml-2">我们的理念</Text>
        </View>

        <View className="mb-4">
          <Text className="block text-base font-bold text-white mb-1">不是教球，是带队</Text>
          <Text className="block text-sm text-gray-400">我们培养的不仅是篮球技能，更是团队精神和竞技素养</Text>
        </View>

        <View className="mb-4">
          <Text className="block text-base font-bold text-white mb-1">不是上课，是成长</Text>
          <Text className="block text-sm text-gray-400">从兴趣到专业，从个人到团队，从训练到比赛</Text>
        </View>

        <View>
          <Text className="block text-base font-bold text-white mb-1">有体系，有出口</Text>
          <Text className="block text-sm text-gray-400">兴趣班 → 青训营 → 梯队 → 校队 → 升学及正式赛事</Text>
        </View>
      </View>

      {/* 预约试训按钮 */}
      <View className="p-4 pb-8">
        <Button 
          className="w-full bg-[#FF6B00] text-white font-bold py-4 rounded-xl"
          onClick={handleNavigateToTrial}
        >
          <Text className="text-white font-bold">预约试训</Text>
        </Button>
      </View>
    </View>
  )
}

export default CoursesPage