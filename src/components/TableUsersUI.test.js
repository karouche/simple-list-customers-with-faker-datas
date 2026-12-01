import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import TableUsersUI from './TableUsersUI';

jest.mock('axios', () => ({ get: jest.fn(), post: jest.fn(), put: jest.fn() }));
jest.mock('./helpers', () => ({ USER_URL: '/users' }));

const existingCustomer = {
  id: 1,
  firstname: 'Avery',
  lastname: 'Stone',
  job: 'Designer',
  company: 'Northstar',
  phonenumber: '555-0100',
  address: { city: 'Montreal', latitude: '45.5', longitude: '-73.6' }
};

beforeEach(() => {
  jest.clearAllMocks();
  axios.get.mockResolvedValue({ data: [existingCustomer] });
});

test('creates a customer through the API and shows it in the list', async () => {
  const createdCustomer = { ...existingCustomer, id: 2, firstname: 'Jordan' };
  axios.post.mockResolvedValue({ data: createdCustomer });
  render(<TableUsersUI />);

  await screen.findByText('Avery');
  fireEvent.click(screen.getByRole('button', { name: 'Add customer' }));
  fireEvent.change(screen.getByLabelText('First name'), { target: { value: 'Jordan' } });
  fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'Lee' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save customer' }));

  await waitFor(() => expect(axios.post).toHaveBeenCalledWith('/users', expect.objectContaining({
    firstname: 'Jordan',
    lastname: 'Lee'
  })));
  expect(await screen.findByText('Jordan')).toBeInTheDocument();
});

test('updates a customer through the API', async () => {
  axios.put.mockResolvedValue({ data: { ...existingCustomer, company: 'Updated company' } });
  render(<TableUsersUI />);

  await screen.findByText('Avery');
  fireEvent.click(screen.getByRole('button', { name: 'Edit' }));
  fireEvent.change(screen.getByLabelText('Company'), { target: { value: 'Updated company' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save customer' }));

  await waitFor(() => expect(axios.put).toHaveBeenCalledWith(
    '/users/1',
    expect.objectContaining({ id: 1, company: 'Updated company' })
  ));
  expect(await screen.findByText('Updated company')).toBeInTheDocument();
});
