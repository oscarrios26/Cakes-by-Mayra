import './CookieGallery.css'
import Layout from '../../components/Layout/Layout'
import { useEffect, useState } from 'react';
import AWS from 'aws-sdk'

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
        <span className='gallery-span'>Cookie Gallery</span>
    <div className='img-flex-container'>
      {cookiePics.map((pic) => (
        <img src={`${process.env.REACT_APP_COOKIES_PREFIX}/${pic.Key.slice(17)}`} alt='cookies' className='img-pics' key={pic.Key}/>
      ))}
      </div>
    </div>
    </Layout>
  )
}
