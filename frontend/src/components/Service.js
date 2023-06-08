import React from 'react'
import { Card } from 'react-bootstrap'
import Rating from './Rating'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

function Service({service}) {
  return (
    <Card className='my-3 p-3 rounded'> 
        <Link to={`/services/${service._id}`}>
            <Card.Img src={service.image} variant='top' />
        </Link>

        <Card.Body>
            <Link to={`/services/${service._id}`}>
                <Card.Title as='div'>
                    <strong>{service.name}</strong>
                </Card.Title>
            </Link>

            <Card.Text as='div'>
                <div className='my-3'>{service.short_description}</div>
            </Card.Text>

            {/* <Card.Text as='div'>
                <Rating value={service.rating} text={`${service.numReviews} reviews`}></Rating>
            </Card.Text> */}
        </Card.Body>
    </Card>
  )
}

Rating.defaultProps = {
    color: '#f8e825'
}

Rating.propTypes = {
    value: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired
}

export default Service