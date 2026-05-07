import { Button, Form } from "react-bootstrap";

function SyntaxProcessor(microcode: string){
    //microcode = microcode.replace("\n", "");

    function getProportions(criteria: string){
        let proportion = 0;
        if (criteria.indexOf("%") != -1 && criteria.indexOf("%") < criteria.indexOf("{")){
            //If percentage
            const percentIndex = criteria.indexOf("%"); // optimization
            proportion = parseInt(criteria.slice(0, percentIndex))
        } else
            if (
                criteria.indexOf("p") != -1 && (
                    criteria.indexOf("p") < criteria.indexOf("<") || 
                    criteria.indexOf("p") > criteria.indexOf(">")
                )
            ){
            //If pseudounits
            const pseudounitIndex = criteria.indexOf("p"); // optimization
            proportion = parseInt(criteria.slice(0, pseudounitIndex))
        } else { /*чел хуйню сморозил*/ }
        
        return proportion
    }

    function getFormula(criteria: string, index: number){
        let formulaType: string = criteria.slice(criteria.indexOf("{") + 1, criteria.indexOf("}"));
        let label: string =       criteria.slice(criteria.indexOf("<") + 1, criteria.indexOf(">"));
        let min:number = parseInt(criteria.slice(criteria.indexOf("(") + 1, criteria.indexOf(")"))) || -1;
        let max:number = parseInt(criteria.slice(criteria.indexOf("[") + 1, criteria.indexOf("]"))) || -1;
        let HTMLrow = <></>;
        if (formulaType == "num"){ // number
            HTMLrow = (
                <tr key={index.toString()} data-weight={getProportions(criteria)}>
                    <td>{label}</td>
                    <td className="number" data-min={min} data-max={max}>
                        <Form.Control type="number"/>
                    </td>
                </tr>
            );
        } else if (formulaType == "%"){ // percentage
            HTMLrow = (
                <tr key={index.toString()} data-weight={getProportions(criteria)}>
                    <td>{label}</td>
                    <td className="percentage" data-min={min}>
                        <Form.Control type="number" defaultValue="0" max="100"/>
                    </td>
                </tr>
            );
        } else if (formulaType == "nce"){ // number-ceil matrix (average)
            HTMLrow = (
                <tr key={index.toString()} data-weight={getProportions(criteria)}>
                    <td>{label}</td>
                    <td className="matrix" data-min={min}>
                        <Form.Control type="number" className="my" placeholder="man" min="0"/>
                        <Form.Control type="number" className="ceil" placeholder="max" min="0"/>
                        <Button type="button" id="nce">vēl...</Button>
                    </td>
                </tr>
            );
        } else if (formulaType == "sum"){ // sum
            HTMLrow = (
                <tr key={index.toString()} data-weight={getProportions(criteria)}>
                    <td>{label}</td>
                    <td className="vector" data-min={min} data-max={max}>
                        <Form.Control type="number" min="0"/>
                        <Button type="button" id="sum">vēl...</Button>
                    </td>
                </tr>
            );
        } else if (formulaType == "avg"){ // avg
            HTMLrow = (
                <tr key={index.toString()} data-weight={getProportions(criteria)}>
                    <td>{label}</td>
                    <td className="vector" data-min={min} data-max={max}>
                        <Form.Control type="number" min="0"/>
                        <Button type="button" id="avg">vēl...</Button>
                    </td>
                </tr>
            );
        }
        return HTMLrow
    }

    let output:JSX.Element[] = [];
    let criterias:Array<string> = microcode.split(";");

    for (let criteriaRAW in criterias) {
        output.push(getFormula(criterias[criteriaRAW], parseInt(criteriaRAW)));
    }
    return output
}

export default SyntaxProcessor