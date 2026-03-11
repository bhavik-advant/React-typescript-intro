// Primitives : numbers, strings , boolean
// More Complex types : arrays , objects
//Functions types , parameters

// Primitives

let age : number;
age = 12;

let userName : string;
userName = 'test'

let isInstructor : boolean;
isInstructor = true;

// More Complex types

let hobbies : string[];
hobbies = ['Sports' , 'coding'];

let rank : number[];

type Person = {
    name : string,
    age : number,
};

// let person : {
//     name : string,
//     age : number,
// };
let person : Person;

person = {
    name : 'Bhavik',
    age : 20
}
// person = {
//     isEmployee : true,
// }

// let people : {
//     name : string,
//     age : number,
// }[];

let people : Person[];
// Type inference

let course = 'React - the Complete Guide'

// course = 12341
let courseUnion : string | number = 'React - the Complete Guide'

courseUnion = 12341

// Functions & Types

function add(a : number,b:number) : number {
    return a + b;

}

function printOutput(value : any){
    console.log(value);
    
}

// Generics

function insertAtBeginning<T>(array :T[] , value :T){
    const newArray = [value , ...array];
    return newArray;

}

const demoArray = [1,2,3,4];

const updatedArray = insertAtBeginning(demoArray , -1);
const stringArray = insertAtBeginning(['a', 'b','c'] , 'd')

// updatedArray[0].split('');

