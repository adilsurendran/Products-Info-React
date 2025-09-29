import React, { useEffect, useState } from 'react'
import { Col, Image, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import Card from 'react-bootstrap/Card'

function DetailsPage() {
    const [userdata,setuserdata] = useState([])
    const paramss = useParams()
    // console.log(paramss);
    
        function datas(){
        fetch('https://dummyjson.com/products')
        .then(a => a.json())
        .then(b => 
            setuserdata(b.products)  
        )
        }
        useEffect(()=> {datas()},[])
        let samedata = (userdata.find(a => a.id == paramss.id))
        // console.log(samedata);
        
  return (
    <>
    {samedata ?
        <Row className='justify-content-md-center py-5'>
            <Col md={6} className='text-white py-2 px-3 px-md-1' style={{ boxShadow: "0px 0px 100px rgba(240, 11, 11, 0.3)" }}>
            <Image src={samedata.images[0]} fluid></Image>
            <h1>Name : {samedata.title}</h1>
            <h3>Brand : {samedata.brand}</h3>
                <p>Description : {samedata.description}</p>
                <h4>Price : {samedata.price}</h4>
                <h4>Rating : {samedata.rating} / 5</h4>
                <h4>Stock : {samedata.stock}</h4>
                <h4>Warranty : {samedata.warrantyInformation}</h4>
                <h4>Shipping : {samedata.shippingInformation}</h4>
                <div className='d-flex gap-2 overflow-x-auto'>
            {samedata.reviews.map(x=>
                <Card style={{ width: '18rem' }} className="bg-dark text-white border-0 shadow">
      <Card.Body >
        <Card.Title>Review</Card.Title>
        <Card.Subtitle className="mb-2">{x.reviewerName}</Card.Subtitle>
        <Card.Text>
          {x.rating}
        </Card.Text>
        <Card.Text>
            {x.comment}
        </Card.Text>
      </Card.Body>
    </Card>
    )}
    </div>
            </Col>
            
        </Row>
        :<h1>Error</h1>}
    </>
)
}

export default DetailsPage