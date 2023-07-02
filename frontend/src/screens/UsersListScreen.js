import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { listUsers } from '../actions/userActions';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { Button, Container, Table } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useNavigate } from 'react-router-dom';

const UsersListScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const usersList = useSelector(state => state.usersList);
    const {loading, error, users} = usersList;

    const userLogin = useSelector((state) => state.userLogin);
    const { userInfo } = userLogin;

    useEffect(() => {
        if(userInfo && userInfo.isAdmin) {
            dispatch(listUsers());
        } else {
            navigate("/login");
        }
    }, [dispatch, navigate, userInfo]);

    const deleteUser = (id) => {
        console.log('working');
    }

  return (
    <Container>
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
                                <LinkContainer to={`/user/${user._id}/edit`}>
                                    <Button variant='info' className='btn-sm'><i className='fas fa-edit'></i></Button>
                                </LinkContainer>
                                <Button variant='danger' className='btn-sm ms-2' onClick={() => deleteUser(user._id)}><i className='fas fa-trash'></i></Button>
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