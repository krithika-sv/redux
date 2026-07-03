import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { IoIosCart } from "react-icons/io";
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { searchProduct } from '../redux/slice/productsSlice';


function Header() {
    const userwishlist = useSelector(state => state.wishlistReducer)

    // console.log("userwishlist-header", userwishlist)

    const count = userwishlist.length

    // console.log("count", count)

    const dispatch = useDispatch()

    const userCart = useSelector(state => state.cartReducer)

    const cartCount = userCart.length

    // console.log("cartCount - count", cartCount)

    return (
        <>
            <div style={{ height: "10vh" }} className='bg-success d-flex justify-content-between py-3'>
                <Link to={"/"} className='d-flex align-items-center ms-5 text-decoration-none'>
                    <FaShoppingCart className='text-white fs-3 fw-bolder me-2' />
                    <span className='text-white fs-3 fw-bolder'>E-Kart</span>
                </Link>
                <div className='d-flex justify-content-evenly' me-5 gap-3>
                    <input type="text" onChange={(e) => dispatch(searchProduct(e.target.value))} placeholder='Search Products...' className='form-control p-1' />
                    <Link to={"/wishList"} className='btn d-flex align-items-center btn-outline-light gap-2 mx-3 p-3'><FaHeart className='text-dangerfs-4' />
                        Wishlist <span className='bg-white text-dark rounded px-2'>{count >= 1 ? count : ""}</span></Link>
                    <Link to={"/cart"} className='btn d-flex align-items-center btn-outline-light gap-2 mx-3 p-3'><IoIosCart className='text-warning fs-3' />
                        Cart <span className='bg-white text-dark rounded px-2'>{cartCount >= 1 ? cartCount : ""}</span></Link>
                </div>
            </div>
        </>)
}

export default Header