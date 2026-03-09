# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The Challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout depending on their device screen size
- See hover and focus states for all interactive elements

### Screenshot

![Project Screenshot](./screenshot.jpg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com) 
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My Process

### Built With

- Semantic HTML5
- CSS custom properties (CSS variables)
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript

---

### What I Learned

During this project, I practiced **form validation using JavaScript** and improved my understanding of **responsive layouts**.

Example of email validation:

```javascript
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

if (!emailRegex.test(email)) {
  console.log("Invalid email address");
}
```

This project also helped me improve my skills in:

- Using CSS variables
- DOM manipulation
- Responsive design
- JavaScript form validation


### Continued Development

In future projects, I want to focus on:

- Improving accessibility (ARIA attributes)
- Writing more reusable and maintainable CSS
- Improving JavaScript validation techniques
- Building more advanced responsive layouts

### Useful Resources

[MDN Web Docs](https://developer.mozilla.org) - Great documentation for HTML, CSS, and JavaScript.
## Author

Frontend Mentor: [https://www.frontendmentor.io/profile/MAXbcv](https://www.frontendmentor.io/profile/MAXbcv)

## Acknowledgments

Thanks to the Frontend Mentor community for providing helpful challenges that help developers improve their frontend development skills.