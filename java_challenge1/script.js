// Creating a new function with an appropriate camelCase name
function changeHeadingText() {
    
    // Using getElementById() to target the heading's id and store it in a variable
    let headingElement = document.getElementById("myHeading");
    
    // Using the textContent property to assign new text to the element
    headingElement.textContent = "The text has been successfully changed by JavaScript!";
    
}