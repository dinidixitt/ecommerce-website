import React from 'react'
import './ProductDescription.css'

const ProductDescription = () => {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>
          An e-commerce website is an online platform that facilitates buying
          and selling of products or services over the Internet. It serves as a
          virtual marketplace where businesses and individuals showcase their
          products, interact with customers, and conduct transactions without
          the need for a physical presence. 
        </p>
        <p>
          E-commerce websites typically display product
          listings with images, descriptions, prices, and specifications to help
          customers make informed decisions. Users can browse through product
          categories, search for specific items, add products to a virtual
          shopping cart, and proceed to checkout for payment and delivery
          options.
        </p>
      </div>
    </div>
  )
}

export default ProductDescription
