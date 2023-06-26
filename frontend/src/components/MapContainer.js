import React from 'react';
import GoogleMapReact from 'google-map-react';

const MapContainer = ({lat, lng}) => {
  if(typeof(lat) === 'undefined' || typeof(lng) === 'undefined') {
    lat = 30.3753;
    lng = 69.3451;
  }
  const defaultProps = {
    center: {
      lat: parseFloat(lat),
      lng: parseFloat(lng)
    },
    zoom: 10
  };

  return (
    <div style={{ height: '180px', width: '400px', marginBottom: '20px' }}>
      <GoogleMapReact
        bootstrapURLKeys={{ key: "" }}
        defaultCenter={defaultProps.center}
        defaultZoom={defaultProps.zoom}
      >
      </GoogleMapReact>
    </div>
  )
}

export default MapContainer