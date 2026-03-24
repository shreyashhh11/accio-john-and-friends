// /** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map((i) => {
    if(i.profession === "developer"){
      console.log(
        `id: ${i.id}, name : ${i.name}, age : ${i.age}, profession : ${i.profession}`
      );
    }
  });
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((i) => {
    if(i.profession === "developer"){
      console.log(
        `id: ${i.id}, name : ${i.name}, age : ${i.age}, profession : ${i.profession}`
      );
    }
  })
}

function addData() {
  //Write your code here, just console.log
  arr.push({ id: 4, name: "susan", age: "20", profession: "intern" });
  // console.log(arr[3]);
  arr.map((i) => {
      console.log(
        `id: ${i.id}, name : ${i.name}, age : ${i.age}, profession : ${i.profession}`
      );
    
  });
}

function removeAdmin() {
  //Write your code here, just console.log
  const array = arr.filter(arr => arr.profession !== "admin"
  )
  // console.log(array);
  array.map((i) =>
      console.log(
        `id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`
      )
    );
  
}

function concatenateArray() {
  //Write your code here, just console.log
  let arr2 = [
    { id: 5, name: "jelly", age: "19", profession: "developer" },
    { id: 6, name: "jems", age: "24", profession: "admin" },
    { id: 7, name: "kart", age: "26", profession: "hr" },
  ];
  
  const arr3 = arr.concat(arr2);
  // console.log(arr3);
  arr3.map((i) =>
      console.log(
        `id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`
      )
    );
}
