"use server"

import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { auth } from "@/lib/auth"

// Initialize S3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ""
  }
})

const S3_BUCKET = process.env.AWS_S3_BUCKET || ""

export async function generateUploadUrl(fileName: string, contentType: string) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  const key = `videos/${session.user.id}/${Date.now()}-${fileName}`

  const command = new PutObjectCommand({
    Bucket: S3_BUCKET,
    Key: key,
    ContentType: contentType
  })

  const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 })

  return {
    uploadUrl,
    key,
    url: `https://${S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`
  }
}

export async function deleteVideoFromS3(key: string) {
  const session = await auth.api.getSession({
    headers: new Headers()
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  // Verify the video belongs to the user
  if (!key.includes(`videos/${session.user.id}/`)) {
    throw new Error("Unauthorized to delete this video")
  }

  const command = new DeleteObjectCommand({
    Bucket: S3_BUCKET,
    Key: key
  })

  await s3Client.send(command)
  return { success: true }
}

export async function getVideoDuration(url: string): Promise<number> {
  // This is a mock implementation
  // In a real application, you would use a video processing service
  // or analyze the video file to get its duration
  return Math.floor(Math.random() * 1800) + 300 // Random duration between 5-30 minutes
}