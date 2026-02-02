import './App.css'

    type StudentProps = {
    name: string;
    course: string;
    yearLevel: number;
    }

function Student({name, course, yearLevel}: StudentProps) {
    return (
    <>
        <h2>{name}</h2>
        <p>Course: {course}</p>
        <p>Year Level: {yearLevel}</p>
    </>
    )
}

export default Student