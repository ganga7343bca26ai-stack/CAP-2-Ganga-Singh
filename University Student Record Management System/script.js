function manageStudents() {

    let students = [
        { id: 1, name: "Rahul", marks: 85, attendance: 90 },
        { id: 2, name: "Amit", marks: 55, attendance: 80 },
        { id: 3, name: "Priya", marks: 92, attendance: 95 },
        { id: 4, name: "Neha", marks: 65, attendance: 85 },
        { id: 5, name: "Karan", marks: 45, attendance: 70 }
    ];

    let student = students.find(s => s.id === 3);

    console.log("Student with ID 3:");
    console.log(student);

    let studentNames = students.map(s => s.name);

    console.log("All Student Names:");
    console.log(studentNames);

    let passedStudents = students.filter(s => s.marks >= 60);

    console.log("Students Scoring 60 or More Marks:");
    console.log(passedStudents);

    console.log("Name and Marks of Each Student:");

    students.forEach(s => {
        console.log("Name:", s.name, "Marks:", s.marks);
    });

    let totalMarks = students.reduce((total, s) => total + s.marks, 0);

    console.log("Total Marks:", totalMarks);

    let averageMarks = students.reduce((total, s) => total + s.marks, 0) / students.length;

    console.log("Average Marks:", averageMarks);

}
