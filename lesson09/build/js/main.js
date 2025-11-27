// Utility Types
const updatedAssignment = (assign, propsToUdate) => {
    return { ...assign, ...propsToUdate };
};
const assign1 = {
    studentId: 'compsci123',
    title: 'Final Project',
    grade: 0,
};
console.log(updatedAssignment(assign1, { grade: 95 }));
const assignGraded = updatedAssignment(assign1, { grade: 95 });
// required and readonly
const recordAssignment = (assign) => {
    return assign;
};
const assignVerified = {
    ...assignGraded,
    verified: true,
};
recordAssignment({ ...assignGraded, verified: true });
// Record
const hexColorMap = {
    red: 'FF000',
    green: '00FF00',
    blue: '0000FF',
};
const finalGrades = {
    Johnny: 'C',
    Sarah: 'A',
};
console.log(finalGrades);
const gradeData = {
    Johnny: { assign1: 67, assign2: 33 },
    Sarah: { assign1: 88, assign2: 91 },
};
const score = {
    studentId: 'c8746',
    grade: 75,
};
const preview = {
    studentId: 'c8746',
    title: 'Final Project',
};
// ReturnType
// type newAssign = { title: string; points: number };
const createNewAssign = (title, points) => {
    return { title, points };
};
const tsAssign = createNewAssign('Utility Types', 100);
console.log(tsAssign);
const assignArgs = ['Generics', 100];
const tsAssign2 = createNewAssign(...assignArgs);
console.log(tsAssign2);
const fetchUsers = async () => {
    const data = await fetch('https://jsonplaceholder.typicode.com/users')
        .then((res) => {
        return res.json();
    })
        .catch((err) => {
        if (err instanceof Error)
            console.log(err.message);
    });
    return data;
};
fetchUsers().then(users => console.log(users));
export {};
//# sourceMappingURL=main.js.map