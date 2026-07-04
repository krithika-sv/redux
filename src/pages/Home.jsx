import React, { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getAllProducts } from '../redux/slice/productsSlice';
import { all } from 'axios';
function Home() {

    const dispatch = useDispatch()

    const { loading, allProducts, error } = useSelector(state => state.productsReducer)
    // console.log("Loading", loading)
    // console.log("Products", allProducts)
    // console.log("Error", error)

    useEffect(() => {
        dispatch(getAllProducts())
    }, [])

    return (
        <>
            <Header />
            <div className='row container-fluid my-3'>
                {
                    loading ? <div className='text-center fs-3 fw-bolder'>Loading.....</div> :
                        allProducts?.map((item, index) => (< div
                            key={index}
                            className='col-sm-12 col-md-6 col-lg-3 px-3'>
                            <Card style={{ width: '100%' }}>
                                <Card.Img className='img-fluid' variant="top" src={item.thumbnail} />
                                <Card.Body className=''>
                                    <Card.Title className='text-center'>{item.title}</Card.Title>
                                    <div className='d-flex justify-content-center' >
                                        <Link to={`/view/${item?.id}`} className='btn btn-outline-success'>View More... </Link>
                                    </div>
                                </Card.Body>
                            </Card>
                        </div>))
                }
            </div >
            <Footer />
        </>
    )
}

export default Home