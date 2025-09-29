import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function Cards({data}) {
    // console.log(data.id);
    
  return (
    <>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={data.images[0]} />
      <Card.Body>
        <Link to={`/details/${data.id}`}>
        <Card.Title>{data.title}</Card.Title></Link>
      </Card.Body>
    </Card>
    </>
  )
}

export default Cards