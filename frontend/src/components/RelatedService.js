import React from 'react'
import { Card } from 'react-bootstrap'

function RelatedService({service}) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={service.image} />
      <Card.Body>
        <Card.Title>{service.name}</Card.Title>
      </Card.Body>
      <Card.Body>
        <Card.Link href={`/service/${service._id}`}>View Details</Card.Link>
      </Card.Body>
    </Card>
  )
}

export default RelatedService