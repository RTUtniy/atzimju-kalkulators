import { useContext, useEffect, useState } from "react"
import { Table, Button, Form } from "react-bootstrap";
import { CourseContext } from "../contexts/courseContext"
import { UniContext } from "../contexts/uniContext"
import SyntaxProcessor from "./syntax";
import "./calc.css"

function Calculator(){
    const uniValue = useContext(UniContext).uni;
    const courseValue = useContext(CourseContext).course;
    const [microcode, setMicrocode] = useState<string>("");
    let inputFieldRows:JSX.Element[] = SyntaxProcessor(microcode);

    const fetchJson = () => {
        fetch(`/src/uni/${uniValue}.json`).then(
            response => {
            return response.json();
        }).then(data => {
            setMicrocode(data[courseValue].code);
            inputFieldRows = SyntaxProcessor(data[courseValue].code);
        }).catch((e: Error) => {
            console.log(e.message);
        });
    }

    useEffect(() => {
        fetchJson()
    },[])

    const resultField: HTMLInputElement | null = document.querySelector("input#result");
    const rows: NodeListOf<HTMLTableRowElement> = document.querySelectorAll("tbody > tr");
    function calculate(){
        let result = 0;
        console.log("+")
        console.log(rows)
        for (const row of rows){
            // get [data-weight]
            const weight: number = parseInt(row.dataset.weight!);
            console.log(weight)
        }
        console.log("-")
        resultField!.value = result.toString();
        console.log(result)
    }

    return <Table striped bordered>
        <tbody>
            {inputFieldRows}
        </tbody>
        <tfoot>
            <tr>
                <td><Button onClick={() => calculate()} variant="primary" style={{backgroundColor: "var(--bs-btn-bg) !important"}}>Aprēķināt</Button></td>
                <td><Form.Control id="result"></Form.Control></td>
            </tr>
        </tfoot>
    </Table>
}

export default Calculator