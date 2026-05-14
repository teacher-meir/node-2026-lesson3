const fs = require('node:fs');

const studentsFile = 'students.txt';

class Student {
    constructor(name, mark) {
        this.name = name;
        this.mark = mark;
    }

    toString() {
        return `${this.name} ${this.mark}`;
    }
}

// student = new Student(...)
// cb      = print2
const addStudent = (student, cb) => {
    // append - הוספת תוכן לקובץ
    // אם לא קיים קובץ בשם זה - יוצר קובץ חדש
    fs.appendFile(studentsFile, student.toString() + '\n', (err) => {
        // לכאן מגיע רק אחרי שההוספה הצליחה/נכשלה
        if (err) {
            console.log('add:', err.message);
        } else {
            console.log(`student ${student.name} added succesfully`);
            cb(); // print2()
        }
    });
};

const getAllStudents = (returnCB) => {
    // returnCB = console.log
    fs.readFile(studentsFile, 'utf-8', (err, data) => {
        // data - נתוני התלמידים מהקובץ
        if (err) {
            returnCB('get:', err.message);
        } else {
            // console.log(data);
            // return data;
            returnCB(data); // console.log(data)
        }
    });
};

module.exports = {
    Student,
    getAllStudents,
    addStudent,
};