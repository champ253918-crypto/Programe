import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3"; // ต้องใช้ PutObjectCommand
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import s3Client from "@/config/credention";

export const getSignedUrlForUpload = async (key: string) => {
    const command = new PutObjectCommand({ // เปลี่ยนเป็น PutObjectCommand
        Bucket: process.env.BUCKET_R2,
        Key: key,
    });
    // สร้าง URL ที่ให้สิทธิ์อัพโหลด (หมดอายุใน 1 ชั่วโมง)
    return await getSignedUrl(s3Client, command, { expiresIn: 3600 });
};

// del object in bucket
export const Deletedobjectbucket = async (key: string) => {
    const command = new DeleteObjectCommand({
        Bucket: process.env.BUCKET_R2,
        Key: key,
    });
    try {
        const response = await s3Client.send(command)
        return response
    } catch (error) {
        console.error('Error deleting file:', error)
        throw error
    }
}