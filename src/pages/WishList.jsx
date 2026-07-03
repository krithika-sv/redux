import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FaCartPlus, FaHeartCircleMinus } from 'react-icons/fa6';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishList } from '../redux/slice/wishlistSlice';
import { addToCart } from '../redux/slice/cartSlice'

function WishList() {
  const userwishlist = useSelector(state => state.wishlistReducer)
  // console.log("userwishlist", userwishlist)

  const dispatch = useDispatch()




  return (
    <>
      <Header />
      <div style={{height:"60vh"}} className='mt-4'>
        <h3 className='text-center fw-bold'>My WishList</h3>
        <div className='row container-fluid my-3'>

          {userwishlist?.length > 0 ? userwishlist?.map((product, index) => (<div className='col-3 px-3'>
            <Card style={{ width: '100%' }}>
              <Card.Img variant="top" src={product.thumbnail} />
              <Card.Body className=''>
                <Card.Title className='text-center'>{product.title}</Card.Title>
                <div className='d-flex justify-content-evenly mt-4 mb-2'>
                  <FaHeartCircleMinus onClick={() => { dispatch(removeFromWishList(product?.id)) }} className='fs-4 text-danger' />
                  <FaCartPlus onClick={() => dispatch(addToCart(product))} className='fs-4 text-success' />

                </div>
              </Card.Body>
            </Card>
          </div>)) : <h3 className='text-center fw-bold'> Your wishlist is Empty...!</h3>
          }


        </div>

      </div>
      <Footer />
    </>


  )
}

export default WishList