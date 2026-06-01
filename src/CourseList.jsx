import { useState, useEffect } from 'react';
import Course from './Course';
// import useFetch from './useFetch';

function CourseList() {

    // const[courses,error]=useFetch();
    const [courses, setCourses] = useState();
    const [error, setError] = useState();

    useEffect(() => {

        fetch('http://localhost:3000/courses')

            .then(response => {
                console.log(response);
                return response.json();
            })

            .then(data => setCourses(data))
            .catch((error) => {
                console.log(error.message);
                setError(error.message);
            })

    }, []);

    function handleDelete(id) {

        const newCourse = courses.filter(
            (course) => course.id !== id
        );

        setCourses(newCourse);
    }

    if (error) {
        return <h1>{error}</h1>;
    }

    if (!courses) {
        return <h1>Loading...</h1>;
    }

    const courselist = courses.map((course) =>

        <Course
            key={course.id}
            name={course.name}
            price={course.price}
            image={course.image}
            rating={course.rating}
            delete={handleDelete}
            id={course.id}
        />

    );

    return (
        <>
            {courselist}
        </>
    );
}

export default CourseList;