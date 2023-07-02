import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { listUsers, deleteUser } from '../actions/userActions';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { Button, Container, Table } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';

const UsersListScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const userLogin = useSelector((state) => state.userLogin);
    const { userInfo } = userLogin;
    
    const usersList = useSelector(state => state.usersList);
    const { loading, error, users } = usersList;
    
    const userDelete = useSelector(state => state.userDelete);
    const { success:deleteSuccess } = userDelete;

    useEffect(() => {
        if(userInfo && userInfo.isAdmin) {
            dispatch(listUsers());
        } else {
            navigate("/login");
        }
        if(deleteSuccess) {
            toast.info('User Deleted Successfully!');
          }
    }, [dispatch, navigate, userInfo, deleteSuccess]);

    const handleDeleteUser = (id) => {
        if(window.confirm("Are you sure?")) {
            dispatch(deleteUser(id));
        }
    }

  return (
    <Container>
        <ToastContainer />
        <h1 className='py-3'>Users</h1>
        {
            loading ? <Loader /> : error ? <Message variant='danger'>{error}</Message> : (
                <Table striped bordered hover responsive className='table-sm'>
                <thead className="text-center text-bg-dark">
                    <tr>
                        <th>Sr. No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <tr key={index}>
                            <td className="p-2">{index+1}</td>
                            <td className="p-2">{user.name}</td>
                            <td className="p-2"><a href={`mailto:${user.email}`}>{user.email}</a></td>
                            <td className="p-2">{user.phone}</td>
                            <td className="p-2">
                                <LinkContainer to={`/admin/users/${user._id}/edit`}>
                                    <Button variant='info' className='btn-sm'><i className='fas fa-edit'></i></Button>
                                </LinkContainer>
                                <Button variant='danger' className='btn-sm ms-2' onClick={() => handleDeleteUser(user._id)}><i className='fas fa-trash'></i></Button>
                            </td>
                        </tr>
                    ))}
                </tbody>

                </Table>
            )
        }
    </Container>
  )
}

export default UsersListScreen