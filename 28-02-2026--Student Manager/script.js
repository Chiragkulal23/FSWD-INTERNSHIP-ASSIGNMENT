// Basic Student Manager

console.log("--- Student Manager App ---");

// Array of student objects
const students = [
    { name: "Alice", marks: 85 },
    { name: "Bob", marks: 92 },
    { name: "Charlie", marks: 78 },
    { name: "Diana", marks: 88 },
    { name: "Evan", marks: 95 }
];

console.log("List of Students:");
students.forEach(student => {
    console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});

// Function to calculate average marks
function calculateAverageMarks(studentArray) {
    if (studentArray.length === 0) {
        return 0; // Prevent dividing by zero
    }
    
    let totalMarks = 0;
    
    // Sum up all the marks
    for (let i = 0; i < studentArray.length; i++) {
        totalMarks += studentArray[i].marks;
    }
    
    // Compute the average
    let average = totalMarks / studentArray.length;
    return average;
}

// Compute and print results
const averageResult = calculateAverageMarks(students);
console.log("------------------------");
console.log(`Average Class Marks: ${averageResult}`);
console.log("------------------------");
