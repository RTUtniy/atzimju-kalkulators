import { useContext, useState } from "react";
import Home from "./main_windows/home";
import Ready from "./main_windows/ready";
import Calculator from "./main_windows/calc";
import { PageContext } from "./contexts/pageContext";
import { CourseContext } from './contexts/courseContext'
function Content(){
    const pageContext = useContext(PageContext);
    const pageValue = pageContext.page;

    const [course, courseSetter] = useState("0");

    if (pageValue == "home")
        {return <Home/>}
    else if (pageValue == "ready")
        {return <CourseContext.Provider value={{course, courseSetter}}><Ready/></CourseContext.Provider>}
    else if (pageValue == "calc")
        {return <CourseContext.Provider value={{course, courseSetter}}><Calculator/></CourseContext.Provider>}
    else {return(
        <h1 className="d-flex justify-content-center align-items-center h-100">Internal app error. :(</h1>
    )}
}

export default Content