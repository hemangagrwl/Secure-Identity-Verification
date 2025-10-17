import AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

const s3 = new AWS.S3({
  endpoint: process.env.S3_ENDPOINT,
  accessKeyId: process.env.S3_ACCESS_KEY_ID,
  secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
  s3ForcePathStyle: true,
  signatureVersion: 'v4',
  region: process.env.S3_REGION || 'us-east-1',
});

const bucket = process.env.S3_BUCKET || 'documents';

export async function putObject(buffer: Buffer, contentType: string): Promise<string> {
  const key = uuidv4();
  await s3
    .putObject({ Bucket: bucket, Key: key, Body: buffer, ContentType: contentType, ACL: 'private' })
    .promise();
  return key;
}
