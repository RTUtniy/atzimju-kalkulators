import { ListGroup, ListGroupItem } from 'react-bootstrap';
import { useContext, useEffect, useState } from 'react';
import { PageContext } from '../contexts/pageContext';
import { UniContext } from '../contexts/uniContext';
import { CourseContext } from '../contexts/courseContext';
import uniFile from '../uni/uni.json';

interface courseData {
    inUni_courseID?: string;
    courseLink?: string;
    name: string;
    code: string;
}

function Ready(){
    const uni: string = useContext(UniContext).uni;
    const courseSetter = useContext(CourseContext).courseSetter;
    const pageSetter = useContext(PageContext).pageSetter;

    function showCalc(courseID: string){
        pageSetter("calc");
        courseSetter(courseID);
    }

    const [courseList, setCourseList] = useState<[String: courseData]>()

    const fetchJson = () => {
        fetch(`/src/uni/${uni}.json`)
        .then(response => {
            return response.json();
        }).then(data => {
            setCourseList(data);
        }).catch((e: Error) => {
            console.log(e.message);
        });
    }
    useEffect(() => {
        fetchJson()
    },[])

    const uni_IDsource: string = new Map(Object.entries(uniFile)).get(uni)!.idSource || "ID";
    const uniName: string = new Map(Object.entries(uniFile)).get(uni)!.name || uni;

    return(
        <div style={{margin: "1.5em"}}>
            <h1 className="mb-3">{uniName}</h1>
            <ListGroup>
                {courseList && Object.entries(courseList).map(([key, value]) => {
                    return(
                        <ListGroupItem key={key} onClick={() => showCalc(key)}>
                            <h5 className="mb-1" style={{cursor: "pointer"}}>{value.name}</h5>
                            <a className="mb-1" style={{cursor: "pointer"}}>{value.courseLink}</a>
                            <br/>
                            <small>{uni_IDsource}: {key}</small>
                        </ListGroupItem>
                    )
                })}
            </ListGroup>
        </div>
    )
}
export default Ready