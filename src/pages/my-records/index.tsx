import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { Calendar, ClipboardList } from 'lucide-react-taro'
import { Badge } from '@/components/ui/badge'

interface BookingRecord {
  id: number
  name: string
  age: string
  height: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createTime: string
}

interface CompetitionRecord {
  id: number
  name: string
  phone: string
  project: string
  note: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createTime: string
}

const MyRecordsPage = () => {
  const [trialBookings, setTrialBookings] = useState<BookingRecord[]>([])
  const [competitionRegs, setCompetitionRegs] = useState<CompetitionRecord[]>([])

  useEffect(() => {
    // 从本地存储读取数据
    const bookings = Taro.getStorageSync('trialBookings') || []
    const regs = Taro.getStorageSync('competitionRegistrations') || []
    setTrialBookings(bookings)
    setCompetitionRegs(regs)
  }, [])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-amber-500">待确认</Badge>
      case 'confirmed':
        return <Badge className="bg-emerald-500">已确认</Badge>
      case 'cancelled':
        return <Badge className="bg-red-500">已取消</Badge>
      default:
        return <Badge className="bg-gray-500">未知</Badge>
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN')
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-4">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-[#FF6B00]">我的报名记录</Text>
      </View>

      {/* 试课预约记录 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <View className="flex flex-row items-center mb-3">
            <Calendar size={20} color="#FF6B00" />
            <Text className="block text-lg font-semibold text-white ml-2">试课预约</Text>
          </View>

          {trialBookings.length === 0 ? (
            <View className="py-8 flex flex-col items-center">
              <Text className="block text-sm text-gray-400">暂无试课预约记录</Text>
            </View>
          ) : (
            trialBookings.map((booking) => (
              <View key={booking.id} className="bg-[#1A1A1A] rounded-lg p-3 mb-2">
                <View className="flex flex-row items-center justify-between mb-2">
                  <Text className="block text-white font-semibold">{booking.name}</Text>
                  {getStatusBadge(booking.status)}
                </View>
                <Text className="block text-sm text-gray-400">年龄：{booking.age} | 身高：{booking.height}</Text>
                <Text className="block text-xs text-gray-500 mt-1">预约时间：{formatDate(booking.createTime)}</Text>
              </View>
            ))
          )}
        </View>
      </View>

      {/* 比赛报名记录 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          <View className="flex flex-row items-center mb-3">
            <ClipboardList size={20} color="#FF6B00" />
            <Text className="block text-lg font-semibold text-white ml-2">比赛报名</Text>
          </View>

          {competitionRegs.length === 0 ? (
            <View className="py-8 flex flex-col items-center">
              <Text className="block text-sm text-gray-400">暂无比赛报名记录</Text>
            </View>
          ) : (
            competitionRegs.map((reg) => (
              <View key={reg.id} className="bg-[#1A1A1A] rounded-lg p-3 mb-2">
                <View className="flex flex-row items-center justify-between mb-2">
                  <Text className="block text-white font-semibold">{reg.name}</Text>
                  {getStatusBadge(reg.status)}
                </View>
                <Text className="block text-sm text-gray-400">项目：{reg.project}</Text>
                <Text className="block text-sm text-gray-400">手机：{reg.phone}</Text>
                {reg.note && <Text className="block text-xs text-gray-500 mt-1">备注：{reg.note}</Text>}
                <Text className="block text-xs text-gray-500 mt-1">报名时间：{formatDate(reg.createTime)}</Text>
              </View>
            ))
          )}
        </View>
      </View>
    </View>
  )
}

export default MyRecordsPage