import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Network } from '@/network'

const CompetitionRegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    note: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    // 验证表单
    if (!formData.name.trim()) {
      Taro.showToast({ title: '请输入姓名', icon: 'none' })
      return
    }
    if (!formData.phone.trim()) {
      Taro.showToast({ title: '请输入手机号', icon: 'none' })
      return
    }

    setIsSubmitting(true)

    try {
      // 调用后端接口提交数据（后端会同步到飞书多维表格）
      const res = await Network.request({
        url: '/api/competition-register',
        method: 'POST',
        data: formData
      })

      console.log('比赛报名响应:', res.data)

      Taro.showToast({ title: '报名成功', icon: 'success', duration: 2000 })
      
      // 清空表单
      setFormData({ name: '', phone: '', note: '' })

      // 返回上一页
      setTimeout(() => {
        Taro.navigateBack()
      }, 2000)
    } catch (error) {
      console.error('报名失败', error)
      Taro.showToast({ title: '报名失败，请稍后重试', icon: 'none' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <View className="min-h-screen bg-[#1A1A1A] pb-20">
      {/* 页面标题 */}
      <View className="px-4 pt-4 pb-2">
        <Text className="block text-xl font-bold text-[#FF6B00]">比赛报名</Text>
        <Text className="block text-sm text-gray-400 mt-1">填写报名信息，提交后等待工作人员确认</Text>
      </View>

      {/* 表单区域 */}
      <View className="px-4 mt-4">
        <View className="bg-[#333333] rounded-lg p-4">
          {/* 姓名 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">姓名</Label>
            <View className="bg-[#1A1A1A] rounded-lg px-4 py-3">
              <Input
                className="w-full bg-transparent text-white"
                placeholder="请输入您的姓名"
                value={formData.name}
                onInput={(e) => handleInputChange('name', e.detail.value)}
              />
            </View>
          </View>

          {/* 手机号 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">手机号</Label>
            <View className="bg-[#1A1A1A] rounded-lg px-4 py-3">
              <Input
                className="w-full bg-transparent text-white"
                placeholder="请输入手机号"
                type="number"
                value={formData.phone}
                onInput={(e) => handleInputChange('phone', e.detail.value)}
              />
            </View>
          </View>

          {/* 备注 */}
          <View className="mb-4">
            <Label className="text-white mb-2 block">备注（选填）</Label>
            <View className="bg-[#1A1A1A] rounded-lg p-3">
              <Textarea
                style={{ width: '100%', minHeight: '80px', backgroundColor: '#1A1A1A', color: '#fff', border: 'none' }}
                placeholder="请输入其他备注信息..."
                placeholderStyle="color: #666"
                value={formData.note}
                onInput={(e) => handleInputChange('note', e.detail.value)}
              />
            </View>
          </View>

          {/* 提交按钮 */}
          <Button 
            className="w-full bg-[#FF6B00] mt-4" 
            disabled={isSubmitting}
            onClick={handleSubmit}
          >
            <Text className="text-white">{isSubmitting ? '提交中...' : '提交报名'}</Text>
          </Button>
        </View>
      </View>
    </View>
  )
}

export default CompetitionRegisterPage