let emp={
    name:"ganga",
    age:25,
    address:{
        city:"Bangalore",
        state:"Karnataka"
    }


};
console.log(emp.name);

let employee :
{
    id: number,
    name: string,
    role: string[]
    salary?: number

} ={
  id: 101,
  name: "Ganga",
  role: ["Test Engineer", "Developer"]
  
}


console.log(employee)
console.log(Object.keys(employee)[0]); // Output: "id"
employee.id = 102; // Modifying the value of the 'id' property
console.log(employee); // Output: { id: 102, name: "Ganga", role: ["Test Engineer", "Developer"] }