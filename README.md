
This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Projects setting  
  In the project, I used some libraries to achieve it, it's an exercise to get into React practice (we need to install them through npm or yarn !).

 - <b>fakers</b> : a _JavaScript library_ for generating fake data 
 - <b>json-server</b> : JSON Server to allow quickly spin up a fake REST API
 - <b>axios</b> :Promise based HTTP client.
 - <b>paginate-array</b> and <b>react-paginate</b> : React components for pagination of datas.
 - <b>Leaflet</b>: displays customer coordinates on OpenStreetMap tiles without an API token.

### Map configuration

No Mapbox token is needed. The map uses Leaflet with
`https://tile.openstreetmap.org/{z}/{x}/{y}.png` and displays an attributed map
with a customer marker and zoom controls.

The public OpenStreetMap tile service is best-effort and intended for light use,
not unlimited production traffic. Follow its
[tile usage policy](https://operations.osmfoundation.org/policies/tiles/):
keep attribution visible, allow the browser to send its Referer and cache tiles,
and do not bulk download or prefetch tiles. For a different OSM tile service,
set `REACT_APP_MAP_TILE_URL` before starting/building the app and check the
provider's attribution and usage requirements.

Customers must have valid latitude and longitude coordinates. Editing an address
does not geocode it, and no browser location permission is requested. Faker's
fictional addresses and independently generated coordinates may not match.
Pelias is not required for showing these existing coordinates.

### Managing customers

Use **Add customer** to create a record, **Edit** to update customer details and
delivery coordinates, or **View** to open the profile and map. First and last
names are required. Changes are saved using POST `/users` and PUT `/users/:id`;
the configured users API must support persistent writes, not just serve static
JSON. Failed saves are displayed in the form so you can retry.
  

### `npm  run server-customers or use  the customers-data-api project  `

#### `npm  run server-customers` 
Runs the json-server and expose *users*  and *products* services on http://localhost:3000.
We may regenerate the datas with : <b>npm run gen-consumers</b>, this will generate a  *dbconsumers.json* file in the <b>server</b> folder.
Once the json server is launched (with the command above!), our "db consumers" will be exposed through theses urls  : 
http://localhost:3000/users  & http://localhost:3000/products 

#### `use customers-data-api` 
 just download and launch the project : 	https://github.com/karouche/customers-data-api  

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:4200](http://localhost:4200) to view it in the browser (the port 3000 is already busy !! ).

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `Deployement`

Netlify builds use Node.js 22, as specified in `.nvmrc` in the site's base
directory. After pushing changes, redeploy the site and check the build log to
confirm the selected version. Agent Runner execution environments are separate
from site builds; check the runner environment if its Node.js warning remains.

a demo can be found here : [https://customers-sales-demo.netlify.app/](https://simple-list-customers-with-faker-data.netlify.app/)
the resources users and products are respectively loaded from [https://json-server-consumers.herokuapp.com/users](https://consumers-data-api.netlify.app/users) and [https://json-server-consumers.herokuapp.com/products](https://consumers-data-api.netlify.app/products)

