// /*
// JavaScript DOM Manipulation Demo
// Topics Covered:
// - Change HTML elements.
// - Change HTML attributes.
// - Change CSS styles.
// - Remove existing HTML elements and attributes.
// - Add new HTML elements and attributes.
// - React to existing HTML events.
// - Create new HTML events.
// */

// // =====================================
// // 1. Array Methods Examples
// // =====================================
// let numbers  = [1, 2, 3, 4, 5, 6];

// // Filter even numbers
// let evenNum = numbers.filter(ele => ele % 2 == 0); // returns [2,4,6]
// console.log("Original Array:", numbers);
// console.log("Even Numbers:", evenNum);

// // Map example: add 3 to each number
// let squared = numbers.map(e => e + 3);
// console.log("Numbers + 3:", squared);

// // Sum function example
// function sum(a, b){
//     return a + b ;
// }
// // Arrow function equivalent
// // const sum = (a, b) => a + b;


// // =====================================
// // 2. Change HTML elements text
// // =====================================
// // 1. Access the <p> element by ID
// let pElement = document.getElementById("mainPID");
// console.log(pElement);

// // 2. Change the text inside the paragraph
// pElement.innerHTML = "Hello Trainees"; // sets new content


// // =====================================
// // 3. Change HTML attributes
// // =====================================
// // Access the first image with class "mainImg"
// let imgElement = document.getElementsByClassName("mainImg")[0];
// // Change its src attribute
// imgElement.src = "images/updated-logo.png";

// // Or directly using ID
// document.getElementById("logo").src = "images/updated-logo.png";


// // =====================================
// // 4. Change CSS styles
// // =====================================
// let h2 = document.getElementById("h2");
// // Change text color and background color
// h2.style.color = "blue";
// h2.style.backgroundColor = "red";


// // =====================================
// // 5. Add new HTML elements
// // =====================================
// // Create a new <p> element
// let newP = document.createElement("p");
// newP.innerText = "JavaScript Course";

// // Append the new paragraph to the first element with class "product"
// let parent = document.getElementsByClassName("product")[0];
// parent.appendChild(newP);


// // =====================================
// // 6. Remove HTML elements
// // =====================================
// document.getElementById("removeP").remove();


// // =====================================
// // 7. Set attributes using JS
// // =====================================
// document.getElementById("test").setAttribute("alt", "Test SetAttribute Method");


// // =====================================
// // 8. React to existing HTML events
// // =====================================
// function onMouse(){
//     document.getElementById("logo").width = "200";
// }

// function onMouseOut(){
//     document.getElementById("logo").width = "150";
// }

// // Example usage in HTML:
// // <img id="logo" src="..." onmouseover="onMouse()" onmouseout="onMouseOut()">


// // =====================================
// // 9. Create new HTML events from JS
// // =====================================
// document.getElementById("btn").addEventListener("click", () => {
//     alert("Sent!!");
// });


let valName = document.getElementById("fullName").innerText;
let Write = /^[A-Za-z\s]+$/;
if(valName === "" || !Write.test(valName)){
    
}
