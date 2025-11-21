import NameCard from "./NameCard";
export default function Hello() {
    const namesList = [
        { studentName: "Josip", course: "BSIT", year: "3" },
        { studentName: "Mimart", course: "BSIT", year: "3" },
        { studentName: "Wilfred", course: "BSIT", year: "3" },
        { studentName: "Harvey", course: "BSIT", year: "3" },
    ];

    const nameList = namesList.map((item) => <NameCard nameData={item} />);



    return (<><h1>List of Student Names</h1>{nameList}</>);}
