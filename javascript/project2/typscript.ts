
let subject: string[] = ["HTML", "CSS", "JavaScript"];
let mark: number[] = [90, 85, 25];

function addmark() {
    subject.push("TypeScript");
    mark.push(85);

    console.log("Marks Added Successfully");
}
function removemark() {
    subject.pop();
    mark.pop();
    console.log("marks remove successfully");

}
function displaymark() {
    console.log("Student Marks:");

    for (let i = 0; i < subject.length; i++) {
        console.log(subject[i] + " : " + mark[i]);
    }
}
function totalmark() {
    let total = 0;

    console.log("Subject total Marks:");

    for (let i = 0; i < mark.length; i++) {
        console.log(subject[i] + " : " + mark[i]);

        total = total + mark[i];
    }

    console.log("Total Marks : " + total);
}
function averagemark() {
    let total = 0;

    for (let i = 0; i < mark.length; i++) {
        total = total + mark[i];
    }

    let average = total / mark.length;

    console.log("Average Marks : " + average);
}
function passsubject() {
    console.log("Pass Subjects:");

    for (let i = 0; i < mark.length; i++) {
        if (mark[i] >= 35) {
            console.log(subject[i] + " : " + mark[i]);
        }
    }
}
function failsubject(){
    console.log("fail subject:");

    for (let i = 0; i < mark.length; i++){
        if( mark[i] < 35){
            console.log(subject[i]+ " :" + mark[i]);
        }
    }
}
function searchmarks() {
    let search = 85;
    let found = false;

    console.log("Search Marks : " + search);

    for (let i = 0; i < mark.length; i++) {
        if (mark[i] == search) {
            console.log(subject[i] + " : " + mark[i]);
            found = true;
        }
    }

    if (found == false) {
        console.log("Marks Not Found");
    }
}
function mapmarks() {
    console.log("Map Marks:");

    let newmarks = mark.map((m) => m + 5);

    for (let i = 0; i < subject.length; i++) {
        console.log(subject[i] + " : " + newmarks[i]);
    }
}
addmark();
removemark();
displaymark();
totalmark();
averagemark();
passsubject();
failsubject();
searchmarks();
mapmarks();

console.log(subject);
console.log(mark);
