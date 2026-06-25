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

async function uploadHonorPhoto() {
  const imagePath = path.join(__dirname, '../../../temp-images/honor-photo.jpg')
  const buffer = fs.readFileSync(imagePath)
  
  const key = await storage.uploadFile({
    fileContent: buffer,
    fileName: 'honors/champion-photo.jpg',
    contentType: 'image/jpeg',
  })
  console.log('Honor photo uploaded, key:', key)
  
  const url = await storage.generatePresignedUrl({
    key: key,
    expireTime: 2592000, // 30天
  })
  console.log('Honor photo URL:', url)
}

uploadHonorPhoto()
