import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

const emptyCustomer = {
  firstname: '',
  lastname: '',
  job: '',
  company: '',
  phonenumber: '',
  avatar: '',
  address: {
    streetName: '',
    city: '',
    zip: '',
    state: '',
    country: '',
    latitude: '',
    longitude: ''
  }
};

function CustomerFormModal({ show, customer, saving, error, onHide, onSave }) {
  const [form, setForm] = useState(emptyCustomer);

  useEffect(() => {
    setForm(customer ? {
      ...emptyCustomer,
      ...customer,
      address: { ...emptyCustomer.address, ...customer.address }
    } : emptyCustomer);
  }, [customer, show]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const updateAddress = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      address: { ...current.address, [name]: value }
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{customer ? 'Edit customer' : 'Add customer'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          <div className="customer-form-grid">
            <Form.Group controlId="customer-firstname">
              <Form.Label>First name</Form.Label>
              <Form.Control name="firstname" value={form.firstname} onChange={updateField} required />
            </Form.Group>
            <Form.Group controlId="customer-lastname">
              <Form.Label>Last name</Form.Label>
              <Form.Control name="lastname" value={form.lastname} onChange={updateField} required />
            </Form.Group>
            <Form.Group controlId="customer-job">
              <Form.Label>Job title</Form.Label>
              <Form.Control name="job" value={form.job} onChange={updateField} />
            </Form.Group>
            <Form.Group controlId="customer-company">
              <Form.Label>Company</Form.Label>
              <Form.Control name="company" value={form.company} onChange={updateField} />
            </Form.Group>
            <Form.Group controlId="customer-phonenumber">
              <Form.Label>Phone number</Form.Label>
              <Form.Control name="phonenumber" type="tel" value={form.phonenumber} onChange={updateField} />
            </Form.Group>
            <Form.Group controlId="customer-avatar">
              <Form.Label>Avatar URL</Form.Label>
              <Form.Control name="avatar" type="url" value={form.avatar} onChange={updateField} />
            </Form.Group>
          </div>
          <h6 className="customer-form-section">Delivery address</h6>
          <div className="customer-form-grid">
            <Form.Group controlId="address-street">
              <Form.Label>Street</Form.Label>
              <Form.Control name="streetName" value={form.address.streetName} onChange={updateAddress} />
            </Form.Group>
            <Form.Group controlId="address-city">
              <Form.Label>City</Form.Label>
              <Form.Control name="city" value={form.address.city} onChange={updateAddress} />
            </Form.Group>
            <Form.Group controlId="address-zip">
              <Form.Label>ZIP / postal code</Form.Label>
              <Form.Control name="zip" value={form.address.zip} onChange={updateAddress} />
            </Form.Group>
            <Form.Group controlId="address-state">
              <Form.Label>State / region</Form.Label>
              <Form.Control name="state" value={form.address.state} onChange={updateAddress} />
            </Form.Group>
            <Form.Group controlId="address-country">
              <Form.Label>Country</Form.Label>
              <Form.Control name="country" value={form.address.country} onChange={updateAddress} />
            </Form.Group>
            <Form.Group controlId="address-latitude">
              <Form.Label>Latitude</Form.Label>
              <Form.Control name="latitude" type="number" step="any" min="-90" max="90" value={form.address.latitude} onChange={updateAddress} />
            </Form.Group>
            <Form.Group controlId="address-longitude">
              <Form.Label>Longitude</Form.Label>
              <Form.Control name="longitude" type="number" step="any" min="-180" max="180" value={form.address.longitude} onChange={updateAddress} />
            </Form.Group>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={saving}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save customer'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default CustomerFormModal;
