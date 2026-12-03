# JavaScript DOM Manipulation Mini-Project

## Overview
This is a foundational web development project demonstrating core JavaScript concepts, specifically Document Object Model (DOM) manipulation and event handling. The project features an interactive HTML page where a user can click a button to dynamically update the text of a heading element without reloading the page.

## Objective:
Demonstrate how to change HTML content using JavaScript. Write code to modify the HTML content dynamically when a button is clicked.

## Instructions Completed
* Create a new folder for your files.
* Create a new JavaScript file (with the .js file extension) and Save your JavaScript file to the new folder.
* Create a new HTML file and use the <script> tags to link the JavaScript file to this HTML file.
* Save the HTML file to the new folder.
* In your HTML file create new HTML heading and button elements.
* Add some text to your HTML heading element.
* Add an id attribute to the HTML heading element.
* Add some text to your HTML button element.
* Create a new function in your JavaScript file and give it an appropriate name using camel case.
* Inside the function body add some statements that will be executed when the function is called: Firstly use the getElementById() method to target the id of the HTML heading element inside your HTML file and store this expression in avariable name when the function is called. Then use the textContent property of the heading element to assign new text to the HTML element when the function is called.
* Use the onclick attribute event handler in the HTML button element to invoke the function when the button is clicked.

## Features
* **Dynamic Content Update:** Changes the text of an HTML heading element on the fly.
* **Event Handling:** Utilizes the `onclick` attribute to trigger JavaScript functions based on user interaction.
* **DOM Selection:** Uses `document.getElementById()` to target and manipulate specific HTML elements.
* **Clean Separation of Concerns:** HTML structure and JavaScript logic are kept in separate, linked files for maintainability.

## Technologies Used
* **HTML5:** For structuring the web page and creating interactive elements.
* **JavaScript:** For client-side scripting and DOM manipulation.

## Project Structure
```text
java_challenge1/
│
├── index.html      # The main HTML file containing the page structure and UI elements
├── styles.css      # The CSS file containing the page design
├── script.js       # The JavaScript file containing the logic and DOM manipulation functions
└── README.md       # Project documentation.
```

## Author
Created by: Zimran Paul  
**Date:** 3rd December 2026
