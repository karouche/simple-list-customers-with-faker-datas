import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import CustomerFormModal from './CustomerFormModal';

test('submits new customer details and address', () => {
  const onSave = jest.fn();
  render(
    <CustomerFormModal
      show
      customer={null}
      saving={false}
      error=""
      onHide={jest.fn()}
      onSave={onSave}
    />
  );

  fireEvent.change(screen.getByLabelText('First name'), { target: { value: 'Avery' } });
  fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'Stone' } });
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Montreal' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save customer' }));

  expect(onSave).toHaveBeenCalledWith(expect.objectContaining({
    firstname: 'Avery',
    lastname: 'Stone',
    address: expect.objectContaining({ city: 'Montreal', latitude: '', longitude: '' })
  }));
});

test('initializes the form with existing customer values', () => {
  render(
    <CustomerFormModal
      show
      customer={{
        firstname: 'Avery',
        lastname: 'Stone',
        address: { city: 'Montreal', latitude: '45.5', longitude: '-73.6' }
      }}
      saving={false}
      error=""
      onHide={jest.fn()}
      onSave={jest.fn()}
    />
  );

  expect(screen.getByLabelText('First name')).toHaveValue('Avery');
  expect(screen.getByLabelText('City')).toHaveValue('Montreal');
});
