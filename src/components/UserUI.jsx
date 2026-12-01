 
import React, { Component } from 'react'
import axios from 'axios'
import Card from 'react-bootstrap/Card'
import TableUI from './TableUI'
import Button from 'react-bootstrap/Button'
 
import { PRODUCTS_URL, USER_URL } from './helpers'
import CustomerMap from './CustomerMap'

 
class UserUI extends Component {

    constructor(props) {        
        super(props);     
        this.state = {
            user: props.location.state || null,
            userError: '',
            products: [],
            productsError: ''
        }                
    }
        
    componentDidMount() {
        if (!this.state.user) {
            axios.get(`${USER_URL}/${encodeURIComponent(this.props.match.params.id)}`)
                .then(res => this.setState({user: res.data}))
                .catch(() => this.setState({userError: 'Customer could not be loaded.'}));
        }
        axios.get(PRODUCTS_URL+`/?userId=${this.props.match.params.id}`)
        .then(res => {                
              const products = res.data;  
              this.setState({products});
        })
        .catch(() => this.setState({productsError: 'Products could not be loaded.'}));
    }

    back= () => {
        this.props.history.push('/users')
    }

    render () {
        const { user, userError, productsError } = this.state;
        if (!user) {
            return (
                <div>
                    <Button className="back" onClick={this.back}> Back </Button>
                    <div className="text-center" role={userError ? 'alert' : 'status'}>
                        {userError || 'Loading customer...'}
                    </div>
                </div>
            );
        }
        const address = user.address || {};
        const hasCoordinates = address.latitude != null && address.longitude != null &&
            String(address.latitude).trim() !== '' && String(address.longitude).trim() !== '';
        const latitude = Number(address.latitude);
        const longitude = Number(address.longitude);
        const validCoordinates = hasCoordinates && Number.isFinite(latitude) &&
            Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;

        return (
            <div>       
                <Button className="back" onClick={this.back}> Back </Button>    
                <div className="container-user">
                    <div className="profil-container">
                        <Card bg="Light" className="card-user">
                            <Card.Header></Card.Header>
                            <Card.Img variant="top" src={this.state.user.avatar} />                                        
                            <Card.Title>{this.state.user.firstname} { } {this.state.user.lastname}</Card.Title>
                            <Card.Subtitle>{this.state.user.job}</Card.Subtitle>
                            <Card.Body>
                                <div className="custom-infos-user">
                                    <p className="company">
                                        Company : {this.state.user.company}
                                    </p>
                                    {this.state.user.address && 
                                        <p> <i className="fa fa-map-marker"></i>
                                            { } {this.state.user.address.state}
                                        </p>
                                    }
                                    <p className="phone">                                                                                                
                                        <i className="fa fa-phone-square" aria-hidden="true"></i> { }
                                        {this.state.user.phonenumber}
                                    </p>
                                    <p className="social-medias-icon">                                                    
                                        <span className="social">
                                            <i className="fa linkedin"/>
                                        </span>
                                        <span className="social">
                                            <i className="fa twitter"/>
                                        </span>
                                        <span className="social">
                                            <i className="fa vimeo"/>
                                        </span>
                                        <span className="social">
                                            <i className="fa facebook"/>
                                        </span>                                                                                                            
                                    </p> 
                                </div>
                            </Card.Body>
                        </Card>
                    </div>
                    <div className="card-container table-shadow">
                        <div className="custom-card-header">                                  
                        </div>
                        <div className="title">
                            Delivery address
                        </div>
                        <div className="sub-title">
                            { this.state.user.address && 
                                <p>{this.state.user.address.streetName}, {this.state.user.address.city} {this.state.user.address.zip}</p>
                            } 
                        </div>
                        <div className="map">
                            {!validCoordinates ? (
                                <p role="status">No valid coordinates are available for this customer.</p>
                            ) : (
                                <CustomerMap latitude={latitude} longitude={longitude} />
                            )}
                        </div>
                    </div>
                </div>                      
                {productsError && <p role="alert" className="text-center">{productsError}</p>}
                <TableUI products={this.state.products} />
            </div>
        )  }
}

export default  UserUI; 