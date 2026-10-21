import axios from "axios";
import AWS from "aws-sdk";

const api = axios.create({
  baseURL: import.meta.env.PROD
    ? `${import.meta.env.VITE_APP_API}`
    : "http://localhost:3000/api",
});


const s3 = new AWS.S3({
  accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
  secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
  region: import.meta.env.VITE_AWS_REGION || ''
});

const uploadParams = (fileKey: string, file: File, bucket: string) => {
  return {
    Bucket: bucket === 'cakes'
      ? (import.meta.env.VITE_CAKES_FORM || '')
      : (import.meta.env.VITE_COOKIE_FORM || ''),
    Key: fileKey,
    Body: file
  };
};

const getdParams = (prefix: string) => {
  return {
    Bucket: import.meta.env.VITE_BUCKET_NAME || '',
    Prefix: prefix === 'cakes'
      ? (import.meta.env.VITE_CAKES_PREFIX || '')
      : (import.meta.env.VITE_COOKIES_PREFIX || ''),
  };
};

const getHomeParams = () => {
  return {
    Bucket: import.meta.env.VITE_BUCKET_NAME || '',
    Prefix: import.meta.env.VITE_PREFIX || ''
  };
};




export { api, s3, uploadParams, getdParams, getHomeParams };
