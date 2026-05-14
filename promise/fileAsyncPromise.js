
const { readFile } = require('node:fs/promises');

const studentsFile = 'students1.txt';

const getAllStudents = () => {
    return readFile(studentsFile, 'utf8');
};

// const { readFile, appendFile } = require("node:fs");
// const getAllStudents = () => {
//     // Promise - מחלקה שמורה שמאפשרת להחזיר משהו בעתיד/בצורה אסינכרונית
//     return new Promise((resolve1, reject1) => {
//         // אם רוצים להחזיר משהו בצורה אסינכרונית
//         // משתמשים באחת מהפונקציות שקיבלנו מהפרומיס
//         // resolve1 - return ... - מקרה של הצלחה
//         // reject1  - throw ...  - מקרה של כשלון

//         readFile(studentsFile, 'utf-8', (err1, data1) => {
//             if (err1) {
//                 reject1(err1);
//             } else {
//                 resolve1(data1);
//             }
//         });
//     });
// };

// const addStudent = (student) => {
//     return new Promise((resolve, reject) => {
//         appendFile(studentsFile, student.toString()+'\n', (err) =>{
//             if (err) {
//                 reject(err);
//             } else {
//                 resolve();
//             }
//         });
//     })
// }

module.exports = { getAllStudents, addStudent };