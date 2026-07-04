import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useParams } from 'react-router-dom'
import { addToWishList } from '../redux/slice/wishlistSlice'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/slice/cartSlice'



function ViewProduct() {

  const [product, setProducts] = useState({})
  const { id } = useParams()

  const dispatch = useDispatch()
  // console.log(id)
  // console.log(product);
  const userwishlist = useSelector(state => state.wishlistReducer)
  // console.log("userwishlist", userwishlist)

  const handleAddToWishList = () => {
    const exist = userwishlist?.find((item) => item.id == product.id)

    if (exist) {
      alert("Product already exist")
    } else {
      dispatch(addToWishList(product))
    }
  }

  useEffect(() => {
    const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
    setProducts(allProducts?.find((item) => (item.id == id)))
  }, [id])
  return (
    <>

      <Header />
      <div>
        <div className='row mt-5'>
          <div className='col-1 p-3 mt-3'></div>
          <div className='col-12 col-sm-6 col-md-4 d-flex justify-content-center flex-column align-items-center'>
            <img className='img-fluid' width={"500px"} src={product?.thumbnail} alt="" />

            <div className='d-flex gap-3'>
              <button className='btn btn-outline-primary' onClick={handleAddToWishList}>Add to Wishlist</button>
              <button className='btn btn-outline-success' onClick={() => {dispatch(addToCart(product)), alert("Product added")}}>Add to Cart</button>

            </div>
          </div>
          <div className='col-1 p-3 mt-3'></div>
          <div className='col-5 p-3 mt-3'>
            <h1>{product?.title}</h1>
            <h3 className='text-danger'>{product?.price}</h3>
            <p><span className='fw-bold'>Brand :</span> {product?.brand}</p>
            <p><span className='fw-bold'>Category :</span> {product?.category}</p>
            <p><span className='fw-bold'>Description : </span> {product?.description}</p>
            <h4 className='mt-3'>Client review</h4>
            {/* <div className='rounded shadow p-3 mt-3'>
              <p><span className='fw-bold'>Collins : </span>would not recommendec</p>
              <p><span className='fw-bold'>Rating : </span>3</p>
            </div> */}
            {
              product?.reviews?.map((review, index) => (
                <div className='rounded shadow p-2 mt-3'>
                  <p>
                    <span className='fw-bold'>
                      {review?.reviewerName + " :"}
                    </span>
                    {" " + review?.comment}
                  </p>
                  <p>
                    <span className='fw-bold'>Rating : </span>
                    <span>{review?.rating} </span>
                  </p>
                </div>
              ))
            }
          </div>
          <div className='col-1 p-3 mt-3'></div>
        </div>
      </div>
      <Footer />
    </>)
}

export default ViewProduct