import AWS from 'aws-sdk'
import './CookieGallery.css'
import { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout'
export default function CookieGallery() {
  const [cookiePics, setCookiePics] = useState([])

  useEffect(() => {
    const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
    region: process.env.REACT_APP_REGION
    });

    async function listObject() {
    const listParams = {
      Bucket: 'cakes-by-mayra',
      Prefix: 'cookies-pictures',
    }
      const listedObjects = await s3.listObjectsV2(listParams).promise()
      listedObjects.Contents.shift()
      setCookiePics(listedObjects.Contents)
    }
    listObject()

  }, [])
 
  return (
    <Layout>
      <div className='img-container'>
        <h2 className='cookie-gallery-span'>Cookie Gallery</h2>
    <div className='img-flex-container'>
      {cookiePics.map((pic, key) => (
        <img src={`${process.env.REACT_APP_COOKIES_PREFIX}/${pic.Key.slice(17)}`} alt='cookie' className='img-pics' key={pic.Key}/>
      ))}
      </div>
    </div>
    </Layout>
  )
}
