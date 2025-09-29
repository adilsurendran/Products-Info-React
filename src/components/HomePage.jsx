import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Cards from './cards'
import NavbarHome from './Navbar'


function HomePage() {
    const [userdata,setuserdata] = useState([])
    function datas(){
    fetch('https://dummyjson.com/products')
    .then(a => a.json())
    .then(b => 
        setuserdata(b.products) 
        
         
    )
    }
    useEffect(()=> {datas()},[])
    // console.log(userdata);
    
    
    
    
    
  return (
      <>
      <NavbarHome/>
    <Row>
      {userdata.map(x=>
        <Col sm={6} lg={4} className='d-flex justify-content-center mb-5'>
            <Cards data={x}/>
        </Col>

)}
      </Row>
      
    </>
  )
}

export default HomePage