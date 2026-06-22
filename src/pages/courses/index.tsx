import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Clock, User, BadgeCheck, CalendarDays, Phone } from 'lucide-react-taro'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

// 课程数据
const coursesData = [
  {
    id: 1,
    name: '青训基础班',
    age: '6-12岁',
    price: '2000元/期',
    duration: '12课时',
    desc: '篮球基础技能训练，包括运球、传球、投篮等基本动作的教学和练习。',
    features: ['专业教练指导', '科学训练体系', '小班教学', '定期考核评估']
  },
  {
    id: 2,
    name: '青训提高班',
    age: '12-16岁',
    price: '3000元/期',
    duration: '16课时',
    desc: '进阶技巧与战术训练，包括防守技巧、进攻战术、团队配合等。',
    features: ['战术训练', '比赛模拟', '体能提升', '个性化指导']
  },
  {
    id: 3,
    name: '成人培训班',
    age: '16岁以上',
    price: '1500元/期',
    duration: '10课时',
    desc: '成人篮球技能提升课程，适合想提高篮球水平的成年人。',
    features: ['灵活时间安排', '实用技巧', '体能训练', '社交篮球']
  },
  {
    id: 4,
    name: '一对一私教',
    age: '不限年龄',
    price: '300元/小时',
    duration: '按需安排',
    desc: '个性化篮球技术指导，根据学员情况量身定制训练计划。',
    features: ['个性化定制', '一对一指导', '灵活时间', '快速提升']
  }
]

// 教练信息
const coachInfo = {
  name: '叶哥',
  title: '主教练',
  level: '国家一级篮球运动员',
  experience: '10年执教经验',
  achievements: ['省级联赛冠军', '市级比赛最佳教练', '培养多名优秀学员'],
  image: 'https://placehold.co/150x150/333333/FF6B00?text=教练照片'
}

const CoursesPage = () => {
  const handleNavigateToTrial = () => {
    Taro.navigateTo({ url: '/pages/trial-booking/index' })
  }

  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: '15632408884' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-20">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-[#FF6B00]">课程介绍</Text>
        <Text className="block text-sm text-gray-400 mt-1">锋芒篮球中心提供专业的篮球培训课程</Text>
      </View>

      {/* 师资力量 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-[#FF6B00] mb-3">师资力量</Text>
          
          <View className="flex flex-row items-center">
            <Image 
              className="w-24 h-24 rounded-lg"
              src={coachInfo.image}
              mode="aspectFill"
            />
            <View className="ml-4 flex-1">
              <Text className="block text-xl font-bold text-white">{coachInfo.name}</Text>
              <Text className="block text-sm text-gray-300">{coachInfo.title}</Text>
              <View className="flex flex-row items-center mt-1">
                <BadgeCheck size={16} color="#FF6B00" />
                <Text className="block text-sm text-[#FF6B00] ml-1">{coachInfo.level}</Text>
              </View>
              <Text className="block text-sm text-gray-400 mt-1">{coachInfo.experience}</Text>
            </View>
          </View>

          <Separator className="bg-[#444444] my-3" />

          <Text className="block text-sm text-gray-400 mb-2">主要成就</Text>
          {coachInfo.achievements.map((achievement, index) => (
            <View key={index} className="flex flex-row items-center mb-1">
              <Badge className="bg-[#FF6B00] mr-2">荣誉</Badge>
              <Text className="block text-sm text-gray-300">{achievement}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 课程体系 */}
      <View className="px-4 mt-4">
        <Text className="block text-lg font-semibold text-[#FF6B00] mb-3">课程体系</Text>
        
        {coursesData.map((course) => (
          <View key={course.id} className="bg-[#333333] rounded-lg p-4 mb-4">
            <View className="flex flex-row items-center justify-between mb-2">
              <Text className="block text-lg font-semibold text-white">{course.name}</Text>
              <Badge className="bg-[#FF6B00]">{course.price}</Badge>
            </View>

            <View className="flex flex-row items-center gap-4 mb-2">
              <View className="flex flex-row items-center">
                <User size={14} color="#FF6B00" />
                <Text className="block text-sm text-gray-300 ml-1">{course.age}</Text>
              </View>
              <View className="flex flex-row items-center">
                <Clock size={14} color="#FF6B00" />
                <Text className="block text-sm text-gray-300 ml-1">{course.duration}</Text>
              </View>
            </View>

            <Text className="block text-sm text-gray-400 mb-2">{course.desc}</Text>

            <View className="flex flex-row gap-2 flex-wrap">
              {course.features.map((feature, index) => (
                <Badge key={index} className="bg-[#1A1A1A] border border-[#FF6B00]">
                  <Text className="text-xs">{feature}</Text>
                </Badge>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* 预约试课 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-white mb-3">预约试课</Text>
          <Text className="block text-sm text-gray-400 mb-4">
            如果您对我们的课程感兴趣，欢迎预约试课体验。
          </Text>
          <View className="flex flex-row gap-3">
            <View className="flex-1">
              <Button className="w-full bg-[#FF6B00]" onClick={handleNavigateToTrial}>
                <CalendarDays size={16} color="#fff" className="mr-1" />
                <Text className="text-white">预约试课</Text>
              </Button>
            </View>
            <View className="flex-1">
              <Button className="w-full bg-[#1A1A1A] border border-[#FF6B00]" onClick={handleCall}>
                <Phone size={16} color="#FF6B00" className="mr-1" />
                <Text className="text-[#FF6B00]">电话咨询</Text>
              </Button>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}

export default CoursesPage