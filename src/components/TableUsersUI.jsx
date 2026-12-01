import React, { Component } from 'react' 
import './TableUI.css'
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Table } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import paginate from 'paginate-array';
import { Spinner } from 'react-bootstrap';
import avatars from '../assets/images/av-customers.jpg'
import { USER_URL} from './helpers'
import CustomerFormModal from './CustomerFormModal'
   

class TableUsersUI extends Component {

    constructor(props){
        super(props);
        this.state = {
            show : false,
            loading : true, 
            saving : false,
            formError : '',
            customerToEdit : null,
            loadError : '',
            size: 5,
            page: 1,
            currPage: null,
            users : [],
            initialUsers : [], 
            searchField : ''
        }

      
        this.previousPage = this.previousPage.bind(this);
        this.nextPage = this.nextPage.bind(this);
        this.filterList = this.filterList.bind(this);
        this.resetFilter = this.resetFilter.bind(this);
        
    }

    componentDidMount() {
        axios.get(USER_URL)
          .then((res) => {
            const users = res.data;
            const { page, size } = this.state;
            this.setState({
              loading: false,
              users,
              initialUsers: users,
              currPage: paginate(users, page, size)
            });
          })
          .catch(() => this.setState({
            loading: false,
            loadError: 'Customers could not be loaded. Please try again later.'
          }));
    }

    openCustomerForm = (customer = null) => {
      this.setState({ show: true, customerToEdit: customer, formError: '' });
    }

    closeCustomerForm = () => {
      if (!this.state.saving) {
        this.setState({ show: false, customerToEdit: null, formError: '' });
      }
    }

    saveCustomer = async (customer) => {
      this.setState({ saving: true, formError: '' });
      try {
        const { customerToEdit, initialUsers, searchField, size } = this.state;
        const response = customerToEdit
          ? await axios.put(`${USER_URL}/${customerToEdit.id}`, { ...customer, id: customerToEdit.id })
          : await axios.post(USER_URL, customer);
        const savedCustomer = response.data;
        const updatedUsers = customerToEdit
          ? initialUsers.map((user) => user.id === savedCustomer.id ? savedCustomer : user)
          : [...initialUsers, savedCustomer];
        const users = this.getFilteredUsers(updatedUsers, searchField);
        const page = customerToEdit
          ? Math.min(this.state.page, Math.max(1, Math.ceil(users.length / size)))
          : Math.max(1, Math.ceil(users.length / size));

        this.setState({
          saving: false,
          show: false,
          customerToEdit: null,
          initialUsers: updatedUsers,
          users,
          page,
          currPage: paginate(users, page, size)
        });
      } catch {
        this.setState({
          saving: false,
          formError: 'Customer could not be saved. Please check your connection and try again.'
        });
      }
    }

    getFilteredUsers = (users, searchField) => {
      const query = searchField.trim().toLowerCase();
      if (!query) return users;
      return users.filter((user) =>
        `${user.firstname || ''} ${user.lastname || ''}`.toLowerCase().includes(query)
      );
    }
    
  previousPage() {
    const { page, size, users } = this.state;


    if (page > 1) {
      const newPage = page - 1;
      const newCurrPage = paginate(users, newPage, size);

      this.setState({
        ...this.state,
        page: newPage,
        currPage: newCurrPage
      });
    }
  }
  
  nextPage() {
    const { currPage, page, size, users } = this.state;    
    if (page < currPage.totalPages) {
      const newPage = page + 1;
      const newCurrPage = paginate(users, newPage, size);
      this.setState({ ...this.state, page: newPage, currPage: newCurrPage });
    }
  }
 
  openUserPage= (row) => {               
    this.props.history.push({ 
        pathname: `/users/${row.id}`,
        state: row
     });
  }

  filterList = (event) => {
      const searchField = event.target.value;
      const users = this.getFilteredUsers(this.state.initialUsers, searchField);
      const { size } = this.state;
      const page = 1;
      this.setState({
             searchField,
             users,
             page,
             currPage: paginate(users, page, size)
       });       
  }

  resetFilter =() => {    
      const users = this.state.initialUsers;
      const { size } = this.state;
      const page = 1;
      this.setState({
             searchField : '',
             users,
             page,
             currPage: paginate(users, page, size)
       }); 
  }

  render() {       
    
      const { page, size, currPage } = this.state;
      
      return (
        <>
        
        <div className="av">
            <img src={avatars} alt=""/>
            <span>customers & sales</span>
        </div>
        <div className="search-filter">
          <div className="customer-list-actions">
            <input
              type="search"
              className="form-control form-control-lg"
              value={this.state.searchField}
              placeholder="Search customers"
              aria-label="Search customers"
              onChange={this.filterList}
            />
            <Button onClick={() => this.openCustomerForm()}>Add customer</Button>
          </div>
          {this.state.searchField && (
            <Button variant="link" className="clear-search" onClick={this.resetFilter}>
              Clear search
            </Button>
          )}
        </div>
 
        
          <Table striped bordered hover size="sm"  width="60%" className="table-shadow">
                <thead className="thead-dark ">
                   <tr>
                            <th>First name</th>
                            <th>Last name</th>
                            <th>Job</th>
                            <th>Company</th>
                            <th>Phone number</th>
                            <th>Actions</th>
                   </tr>
                </thead>
                
                
                <tbody>
                 {currPage &&
                   currPage.data.map(row=> (                                 
                         <tr key={row.id}>
                            <td>{row.firstname}</td>
                            <td>{row.lastname}</td>
                            <td>{row.job}</td>  
                            <td>{row.company}</td>  
                            <td>{row.phonenumber}</td> 
                            <td> 
                                 <Button variant="info" size="sm" onClick={() => this.openCustomerForm(row)}>Edit</Button>
                                 {' '}
                                 <Button variant="outline-secondary" size="sm" onClick={() => this.openUserPage(row)}>View</Button>
                              </td>
                          </tr>   
                    ))}                                      

                    {!this.state.loading && !this.state.loadError && currPage && currPage.data.length === 0 && (
                      <tr><td colSpan="6" className="text-center">No customers found.</td></tr>
                    )}

                    <tr>
                            <td colSpan="6" className="sp-loading">
                               {this.state.loadError && <div className="text-danger" role="alert">{this.state.loadError}</div>}
                               {this.state.loading &&  
                                <Button variant="success" disabled>
                                        <Spinner
                                            as="span"
                                            animation="grow"
                                            size="sm"
                                            role="status"
                                            aria-hidden="true"
                                        />
                                        Loading...
                                </Button>
                              }                              
                           </td>                            
                    </tr>  
                  </tbody>
                  
                  <tfoot>                  
                    <tr>
                      <td colSpan="6">
                      { this.state.users.length > size && (
                          <span className="btns">
                              <Button disabled={page===1} className="previous" onClick={this.previousPage}>Previous Page</Button> 
                              <Button disabled={page===currPage.totalPages} className="next" onClick={this.nextPage}>Next Page</Button>
                              <span aria-live="polite">Page {page} of {currPage.totalPages}</span>
                           </span>
                           )} 
                      </td>                       
                    </tr> 
                  </tfoot>
                    
             </Table>
             <CustomerFormModal
               show={this.state.show}
               customer={this.state.customerToEdit}
               saving={this.state.saving}
               error={this.state.formError}
               onHide={this.closeCustomerForm}
               onSave={this.saveCustomer}
             />
          </>
      );
    }
  }

  export default TableUsersUI;