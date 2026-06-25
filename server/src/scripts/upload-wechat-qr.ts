import { S3Storage } from 'coze-coding-dev-sdk'
import * as fs from 'fs'
import * as path from 'path'

const storage = new S3Storage({
  endpointUrl: process.env.COZE_BUCKET_ENDPOINT_URL,
  accessKey: '',
  secretKey: '',
  bucketName: process.env.COZE_BUCKET_NAME,
  region: 'cn-beijing',
})

async function uploadWechatQR() {
  const imagePath = path.join(__dirname, '../../../temp-images/wechat-qr.jpg')
  const buffer = fs.readFileSync(imagePath)
  
  const key = await storage.uploadFile({
    fileContent: buffer,
    fileName: 'trial-booking/wechat-qr.jpg',
    contentType: 'image/jpeg',
  })
  
  console.log('Upload key:', key)
  
  // 生成一年有效期的 URL
  const url = await storage.generatePresignedUrl({
    key: key,
    expireTime: 3600 * 24 * 365, // 一年
  })
  console.log('URL:', url)
}

uploadWechatQR()