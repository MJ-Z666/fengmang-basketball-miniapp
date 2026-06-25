import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { User, Calendar, ClipboardList, ChevronRight, Phone } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

const ProfilePage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userInfo, setUserInfo] = useState<{ nickName: string; avatarUrl: string } | null>(null)

  useEffect(() => {
    // 检查本地存储的用户信息
    const storedUserInfo = Taro.getStorageSync('userInfo')
    if (storedUserInfo) {
      setIsLoggedIn(true)
      setUserInfo(storedUserInfo)
    }
  }, [])

  const handleLogin = async () => {
    try {
      // 获取用户信息
      const { userInfo: info } = await Taro.getUserProfile({
        desc: '用于完善用户资料'
      })
      
      // 存储用户信息
      Taro.setStorageSync('userInfo', info)
      setIsLoggedIn(true)
      setUserInfo(info)
      
      Taro.showToast({ title: '登录成功', icon: 'success' })
    } catch (error) {
      console.error('登录失败', error)
      Taro.showToast({ title: '登录失败', icon: 'none' })
    }
  }

  const handleNavigateTo = (path: string) => {
    if (!isLoggedIn) {
      Taro.showToast({ title: '请先登录', icon: 'none' })
      return
    }
    Taro.navigateTo({ url: path })
  }

  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: '03142521700' })
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-4">
      {/* 用户信息区域 */}
      <View className="px-4 pt-6 pb-4">
        {isLoggedIn ? (
          <View className="bg-[#333333] rounded-lg p-4 flex flex-row items-center">
            <Avatar className="w-16 h-16">
              <AvatarImage src={userInfo?.avatarUrl || ''} />
              <AvatarFallback>
                <User size={32} color="#FF6B00" />
              </AvatarFallback>
            </Avatar>
            <View className="ml-4">
              <Text className="block text-lg font-semibold text-white">{userInfo?.nickName || '锋芒学员'}</Text>
              <Text className="block text-sm text-gray-400">欢迎来到锋芒篮球中心</Text>
            </View>
          </View>
        ) : (
          <View className="bg-[#333333] rounded-lg p-6 flex flex-col items-center">
            <Avatar className="w-16 h-16 mb-3">
              <AvatarFallback>
                <User size={32} color="#FF6B00" />
              </AvatarFallback>
            </Avatar>
            <Text className="block text-sm text-gray-400 mb-4">登录后可查看报名记录</Text>
            <Button className="bg-[#FF6B00] w-full max-w-xs" onClick={handleLogin}>
              <Text className="text-white">微信登录</Text>
            </Button>
          </View>
        )}
      </View>

      {/* 功能入口 */}
      <View className="px-4 mt-2">
        <View className="bg-[#333333] rounded-lg">
          {/* 试训预约 */}
          <View 
            className="flex flex-row items-center justify-between p-4 border-b border-[#444444]"
            onClick={() => handleNavigateTo('/pages/trial-booking/index')}
          >
            <View className="flex flex-row items-center">
              <Calendar size={20} color="#FF6B00" />
              <Text className="block text-white ml-3">试训预约</Text>
            </View>
            <ChevronRight size={20} color="#666666" />
          </View>

          {/* 比赛报名 */}
          <View 
            className="flex flex-row items-center justify-between p-4 border-b border-[#444444]"
            onClick={() => handleNavigateTo('/pages/competition-register/index')}
          >
            <View className="flex flex-row items-center">
              <ClipboardList size={20} color="#FF6B00" />
              <Text className="block text-white ml-3">比赛报名</Text>
            </View>
            <ChevronRight size={20} color="#666666" />
          </View>

          {/* 我的报名记录 */}
          <View 
            className="flex flex-row items-center justify-between p-4"
            onClick={() => handleNavigateTo('/pages/my-records/index')}
          >
            <View className="flex flex-row items-center">
              <User size={20} color="#FF6B00" />
              <Text className="block text-white ml-3">我的报名记录</Text>
            </View>
            <ChevronRight size={20} color="#666666" />
          </View>
        </View>
      </View>

      {/* 联系客服 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <Text className="block text-lg font-semibold text-white mb-3">联系我们</Text>
          <View className="flex flex-row items-center justify-between" onClick={handleCall}>
            <View className="flex flex-row items-center">
              <Phone size={20} color="#FF6B00" />
              <Text className="block text-sm text-gray-300 ml-2">客服电话：0314-2521700</Text>
            </View>
            <Button className="bg-[#FF6B00]" size="sm">
              <Text className="text-white text-xs">拨打</Text>
            </Button>
          </View>
        </View>
      </View>

      {/* 版本信息 */}
      <View className="px-4 mt-6">
        <Text className="block text-center text-xs text-gray-500">锋芒篮球中心 v1.0.0</Text>
      </View>
    </View>
  )
}

export default ProfilePage