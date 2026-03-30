import React from 'react'

const CloudImage = ({url,alt="image"}) => {
  return (
    <div>
      <img
       src={url}
       alt={alt}
       style={{height:'400px', width:"400px", borderRadius:'10px'}}
      />
    </div>
  )
}

export default CloudImage
