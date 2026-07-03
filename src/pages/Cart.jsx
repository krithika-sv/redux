import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { increment, removeItemFromCart, decrement, emptyCart } from '../redux/slice/cartSlice';


function Cart() {
  const userCart = useSelector(state => state.cartReducer)
  console.log("userCart - new", userCart)


  // const sum = userCart.length > 0 ? userCart.reduce((a, b) => (a + b.totalPrice, 0)) : 0
  const sum = userCart.reduce(
    (acc, item) => acc + item.totalPrice,
    0 // initial value avoids errors on empty arrays
  );

  console.log("sum1", sum)
  const dispatch = useDispatch()


  const handleDecrement = (product) => {
    if (product.quantity > 1) {
      dispatch(decrement(product.id))
    }
    else {
      dispatch(removeItemFromCart(product.id))
    }
  }

  const checkOut = () => {
    dispatch(emptyCart())
    alert(" The products are checked out successfully!")
  }
  return (
    <> <Header />

      <div style={{height:"60vh"}} className='container mt-5'><h1 className='mt-5'> Cart Summary</h1>

        {userCart.length >= 1 ? <div className='row mt-3 '>
          <div className='col-8 rounded shadow-lg'>
            <table className='table'>
              <thead><tr>
                <th>#</th>
                <th>Name</th>
                <th>Image</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Action</th>
              </tr></thead>
              <tbody>
                {
                  userCart?.map((product, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{product?.title}</td>
                      <td><img width={"50px"} src={product?.thumbnail} alt="" /></td>
                      <td className='d-flex align-items-center gap-2'>
                        <span className='btn btn-outline-dark' onClick={() => handleDecrement(product)}>-</span>
                        <span className='bg-dark rounded text-white  py-2 px-3'>{product?.quantity}</span>
                        <span className='btn btn-outline-dark' onClick={() => dispatch(increment(product?.id))}>+</span>
                      </td>

                      <td>{product?.price}</td>
                      <td><MdDelete onClick={() => dispatch(removeItemFromCart(product?.id))} className='fs-3 text-danger' />
                      </td>
                    </tr>
                  ))
                }

              </tbody>

            </table>

            <div className='p-3 d-flex justify-content-end gap-4'>
              <div className='btn btn-outline-danger' onClick={() => dispatch(emptyCart())}>Empty Cart</div>
              <Link to={"/"} className='btn btn-outline-success'>Shop More</Link>
            </div>

          </div>
          <div className='col-1 '></div>
          <div className='col-3 shadow-lg rounded p-3'>
            <h3>Total amount : <span className='text-success'>{"₹"+sum.toFixed(2)}</span>  </h3>
            <h3>Total no: of Products : <span className='text-success'>{userCart?.length}</span>  </h3>
            <hr />
            <button style={{ width: "100%" }} className='btn btn-success ' onClick={checkOut}>Checkout</button>
          </div>
        </div> : <h3 className='text-center fw-bold'> Your CartList is Empty...!</h3>}

      </div>
      <Footer />
    </>

  )
}

export default Cart