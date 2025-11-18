// Original JS code
// const year = document.getElementById('year');
// const thisYear = new Date().getFullYear();
// year.setAttribute('datetime', thisYear);
// year.textContent = thisYear;
// TS code 1st version
// const year = document.getElementById('year');
// const thisYear = new Date().getFullYear();
// if (year !== null) {
//   year.setAttribute('datetime', thisYear.toString());
//   year.textContent = thisYear.toString();
// }
// TS code 2nd version
// const year = document.getElementById('year') as HTMLTimeElement;
// const thisYear: string = new Date().getFullYear().toString();
// year.setAttribute('datetime', thisYear);
// year.textContent = thisYear;
const year = document.getElementById('year');
if (year instanceof HTMLTimeElement) {
    const thisYear = new Date().getFullYear().toString();
    year.setAttribute('datetime', thisYear);
    year.textContent = thisYear;
}
else {
    console.warn("⚠️ Element with ID 'year' not found or not a <time> element.");
}
export {};
//# sourceMappingURL=copyright.js.map