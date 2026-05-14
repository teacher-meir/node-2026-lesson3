const { getAllStudents, addStudent } = require("./fileAsyncPromise");

getAllStudents()
    .then((ans) => {
        console.log('students');
        console.log('=============================');
        console.log(ans);

        const [, , name, mark] = process.argv;
        return addStudent(new Student(name, mark)); // to next then
    })
    .then(() => {
        // addStudent של הפונקציה resolve-לכאן מגיע אחרי ה
        console.log('student added succussfuly');
        return getAllStudents();
    })
    .then(console.log)
    // .then(x => console.log(x))
    .catch(error1 => console.log('ERROR!!!!', error1.message));