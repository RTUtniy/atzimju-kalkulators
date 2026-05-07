import { useContext } from "react";
import { CardGroup, Card, CardImg, CardTitle, CardText, CardBody } from "react-bootstrap";
import { PageContext } from '../contexts/pageContext';
import { UniContext } from '../contexts/uniContext';
import './home.css';
import uniFile from '../uni/uni.json';

function Home(){
    const pageSetter = useContext(PageContext).pageSetter;
    const uniSetter = useContext(UniContext).uniSetter;

    return(
        <CardGroup className="d-flex flex-column justify-content-center align-items-center h-100">
            {uniFile && Object.entries(uniFile).map(([key, value]) => {
                return(
                    <Card key={key} id={key} onClick={()=> {uniSetter(key); pageSetter("ready");}}>
                        <CardBody>
                            <CardImg src={value.image}/>
                            <CardTitle>{key}</CardTitle>
                            <CardText>{value.name}</CardText>
                        </CardBody>
                    </Card>
                )
            })}
        </CardGroup>
    )
}

export default Home