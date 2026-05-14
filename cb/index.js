const { getAllStudents, addStudent, Student } = require("./fileAsyncCB");

// const printData = (x) => {
//     console.log('students is:');
//     console.log(x);
// };
// getAllStudents(printData);

// 1. קריאת הנתונים מהקובץ
// 2. הוספת תלמיד
// 3. קריאת הנתונים מהקובץ

const print2 = () => {
    console.log('===========================');
    getAllStudents(console.log)
};

const addStudentFromCMD = (st) => {
    // אחרי שגמר לקרוא את הקובץ
    console.log('===========================');
    console.log(st); // data

    // addStudent(new Student('sara', 90));
    // addStudent(new Student('riki', 100));
    const [, , name, mark] = process.argv;
    addStudent(new Student(name, mark), print2);
};

getAllStudents((addStudentFromCMD));

// getAllProducts();