import React from 'react'
import './NewCollection.css'
import new_collections from '../Assets/Frontend_Assets/new_collections'

const NewCollections = () => {
  return (
    <div className='new-collections'>
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {new_collections.map((item, i) => {
          return (
            <div key={i} className="collection-item">
              <img src={item.image} alt="" />
              <p>{item.name}</p>
              <div className="collection-prices">
                <span className="collection-price-new">${item.new_price}</span>
                <span className="collection-price-old">${item.old_price}</span>
              </div>
            </div>
          )
        })}
      </div>
      <button className="collections-btn">View All</button>
    </div>
  )
}

export default NewCollections
