import { useState, useEffect } from 'react';

const useFetch = () => {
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
    return [courses,error];
}
export default useFetch