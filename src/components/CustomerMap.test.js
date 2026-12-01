import React from 'react';
import { act, render, screen } from '@testing-library/react';
import L from 'leaflet';
import CustomerMap from './CustomerMap';

test('centers a Leaflet map and marker on the customer with attributed OSM tiles', () => {
  const mapSpy = jest.spyOn(L, 'map');
  const { container, unmount } = render(<CustomerMap latitude={45.5} longitude={-73.6} />);
  const map = mapSpy.mock.results[0].value;
  expect(map.getCenter()).toEqual(L.latLng(45.5, -73.6));
  let marker;
  map.eachLayer(layer => {
    if (layer instanceof L.Marker) marker = layer;
  });
  expect(marker.getLatLng()).toEqual(L.latLng(45.5, -73.6));
  expect(screen.getByAltText('Customer location')).toHaveAttribute('src');
  expect(screen.getByRole('link', { name: 'OpenStreetMap' })).toHaveAttribute(
    'href', 'https://www.openstreetmap.org/copyright'
  );
  expect(container.querySelector('.leaflet-tile')).toHaveAttribute(
    'src', expect.stringContaining('https://tile.openstreetmap.org/')
  );
  unmount();
  mapSpy.mockRestore();
});

test('reports tile failures and cleans up the map when coordinates change or it unmounts', () => {
  const mapSpy = jest.spyOn(L, 'map');
  const { rerender, unmount } = render(
    <CustomerMap latitude={45.5} longitude={-73.6} />
  );
  const map = mapSpy.mock.results[0].value;
  act(() => {
    map.eachLayer(layer => {
      if (layer instanceof L.TileLayer) layer.fire('tileerror');
    });
  });
  expect(screen.getByRole('alert')).toHaveTextContent('Map tiles could not be loaded');

  const removeSpy = jest.spyOn(map, 'remove');
  rerender(<CustomerMap latitude={0} longitude={0} />);
  expect(removeSpy).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  const updatedMap = mapSpy.mock.results[1].value;
  expect(updatedMap.getCenter()).toEqual(L.latLng(0, 0));
  const updatedRemoveSpy = jest.spyOn(updatedMap, 'remove');
  unmount();
  expect(updatedRemoveSpy).toHaveBeenCalledTimes(1);
  mapSpy.mockRestore();
});
