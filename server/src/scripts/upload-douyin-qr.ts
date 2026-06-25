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

async function uploadDouyinQR() {
  const imagePath = path.join(__dirname, '../../../temp-images/douyin-qr.jpg')
  const buffer = fs.readFileSync(imagePath)
  
  const key = await storage.uploadFile({
    fileContent: buffer,
    fileName: 'video/douyin-qr.jpg',
    contentType: 'image/jpeg',
  })
  console.log('Douyin QR uploaded, key:', key)
  
  const url = await storage.generatePresignedUrl({
    key: key,
    expireTime: 2592000, // 30天
  })
  console.log('Douyin QR URL:', url)
}

uploadDouyinQR()
