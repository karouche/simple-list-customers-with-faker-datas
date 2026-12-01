import React from 'react';
import { act, render, screen } from '@testing-library/react';
import axios from 'axios';
import UserUI from './UserUI';

jest.mock('axios', () => ({ get: jest.fn() }));
jest.mock('./helpers', () => ({
  __esModule: true,
  USER_URL: '/users',
  PRODUCTS_URL: '/products',
  MAP_TILE_URL: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
}));
jest.mock('./TableUI', () => () => null);

const customer = {
  id: 1,
  firstname: 'Avery',
  lastname: 'Stone',
  address: { latitude: '45.5', longitude: '-73.6' }
};

function renderUser(state = customer) {
  return render(<UserUI location={{ state }} match={{ params: { id: '1' } }} history={{ push: jest.fn() }} />);
}

beforeEach(() => {
  jest.clearAllMocks();
  axios.get.mockResolvedValue({ data: [] });
});

test('displays the customer location without a Mapbox token', async () => {
  renderUser();
  await act(async () => {});
  expect(screen.getByLabelText('Customer location map')).toBeInTheDocument();
  expect(screen.getByAltText('Customer location')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

test.each([
  { latitude: '', longitude: '' },
  { latitude: '91', longitude: '0' },
  { latitude: '0', longitude: '181' },
  { latitude: 'invalid', longitude: '0' }
])('does not display a map for invalid coordinates %o', async (address) => {
  renderUser({ ...customer, address });
  await act(async () => {});
  expect(screen.getByRole('status')).toHaveTextContent('No valid coordinates');
  expect(screen.queryByLabelText('Customer location map')).not.toBeInTheDocument();
});

test('loads the customer on a direct profile visit', async () => {
  axios.get.mockImplementation(url => Promise.resolve({ data: url === '/users/1' ? customer : [] }));
  renderUser(null);
  expect(await screen.findByText('Avery Stone')).toBeInTheDocument();
  expect(axios.get).toHaveBeenCalledWith('/users/1');
  expect(screen.getByLabelText('Customer location map')).toBeInTheDocument();
});
