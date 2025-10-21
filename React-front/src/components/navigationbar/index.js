import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { Image } from "./style";

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import DropTitle from "../droptitle";
import Banks_logo from '../../images/logo_brasif.png';

import UserContext from '../../contexts/UserContext';
import { Client, removeToken } from '../../api/client';
import { removePermissions } from '../../service/PermissionService';
import { getDataUser, removeDataUser } from '../../service/UserService';
import './NavigationBar.css'; 

function NavigationBar() {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const dataUser = getDataUser();

    function logout() {
        setTimeout(() => {
            Client.post('auth/logout')
                .then(res => {
                    removeToken();
                    removePermissions();
                    removeDataUser();
                    navigate('/login');
                })
                .catch(function (error) {
                    console.log(error);
                });
        }, 1000);
    }

    return (
        <Navbar expand="lg" style={{ backgroundColor: '#dceefaff' }}>
            <Container fluid>
                <Navbar.Brand href="#">
                    <Image src={Banks_logo} />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0 d-flex align-items-center"
                        style={{ maxHeight: '100px', gap: '32px' }}
                        navbarScroll
                    >
                        <Nav.Link 
                            onClick={() => navigate('/clientes')}
                            className="d-flex align-items-center nav-link-custom"
                        >
                            
                            <span className="ms-2 fw-bolder text-custom">
                                Clientes
                            </span>
                        </Nav.Link>

                        <Nav.Link 
                            onClick={() => navigate('/conta')}
                            className="d-flex align-items-center nav-link-custom"
                        >
                            
                            <span className="ms-2 fw-bolder text-custom">
                                Contas 
                            </span>
                        </Nav.Link>

                        <Nav.Link 
                            onClick={() => navigate('/extrato')}
                            className="d-flex align-items-center nav-link-custom"
                        >
                           
                            <span className="ms-2 fw-bolder text-custom">
                                Extrato
                            </span>
                        </Nav.Link>

                        <Nav.Link 
                            onClick={() => navigate('/aplicacoes')}
                            className="d-flex align-items-center nav-link-custom"
                        >
                           
                            <span className="ms-2 fw-bolder text-custom">
                                Aplicações 
                            </span>
                        </Nav.Link>
                    </Nav>

                    <NavDropdown
                        title={<DropTitle text={dataUser ? dataUser.fullName : 'Visitante'} />}
                        id="navbarScrollingDropdown"
                        className="me-5"
                    >
                        <NavDropdown.Item href="#" className="me-5">
                            {dataUser ? dataUser.email : 'visitante@gmail.com'}
                        </NavDropdown.Item>
                        <NavDropdown.Item onClick={() => logout()} className="me-5">
                            Sair
                        </NavDropdown.Item>
                    </NavDropdown>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavigationBar;
