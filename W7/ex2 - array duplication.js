// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "An", lastName: "Lay", age: 20, batch: 8},
  { firstName: "Bình", lastName: "Mi",  age: 22, batch: 4 },
  { firstName: "Cẩm", age: 21 },
  { firstName: "An", age: 19 }, // Duplicate first name !
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {string} lastName 
 * @param {age} newAge  - the student new 
 * @param {batch} batch
 */
function updateStudentAge(firstName, lastName, newAge, batch) {
  let student = STUDENTS_DATA.find((s) => s.lastName === lastName);
  if (student) {  
    student.firstName = firstName;
    student.lastName = lastName;
    student.age = newAge;
    student.batch = batch;
  
  }
}

// 1 - Update An age to 30
updateStudentAge("An", "Lay", 30, 1);
updateStudentAge("Binh", "Mi", 50, 2);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
