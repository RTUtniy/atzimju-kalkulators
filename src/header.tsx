import { MouseEventHandler, useContext } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { PageContext } from './contexts/pageContext';
import { UniContext } from './contexts/uniContext';

function Header () {
    const pageContext = useContext(PageContext);
    const pageSetter = pageContext.pageSetter;
    const uniContext = useContext(UniContext);
    const uniSetter = uniContext.uniSetter;

    function pageChangeHandler(newPageName: string): MouseEventHandler<HTMLElement> | undefined{
        pageSetter(newPageName)
        return;
    }

    function uniChangeHandler(newUniName: string): MouseEventHandler<HTMLElement> | undefined{
        uniSetter(newUniName)
        pageChangeHandler("ready")
        return;
    }

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand style={{cursor: "pointer"}} onClick={() => pageChangeHandler("home")}>Atzīmju kalkulators</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link onClick={() => pageChangeHandler("code")}>Iekodēts kalkulators</Nav.Link>
                        <NavDropdown title="Universitātes" id="basic-nav-dropdown">
                            <NavDropdown.Item onClick={() => uniChangeHandler("RTU")}>Rīgas Tehniskā Universitāte</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header