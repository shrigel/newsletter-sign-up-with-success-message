# Frontend Mentor - Newsletter Sign-up Form with Success Message Solution

This is my solution to the **Newsletter Sign-up Form with Success Message** challenge on Frontend Mentor. The objective of this project is to recreate a responsive newsletter sign-up experience while practicing form validation, responsive layouts, SCSS, JavaScript interactivity, and state management.

## Preview

![Newsletter Sign-up Form Preview](./assets/images/preview.png)

## Links

- **Live Site:** https://shrigel.github.io/newsletter-sign-up-with-success-message/
- **Frontend Mentor Challenge:** https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv

## Built With

- Semantic HTML5
- CSS3
- SCSS / Sass
- Vanilla JavaScript
- Flexbox
- CSS Custom Properties
- Responsive Design
- Responsive Images with `<picture>`
- Media Queries
- Local Roboto Font (`@font-face`)
- HTML5 Form Validation API

## Layout

The original design was created for the following viewport widths:

- **Mobile:** 375px
- **Desktop:** 1440px

The interface adapts across multiple breakpoints, using dedicated illustration assets for mobile, tablet, and desktop layouts. The desktop version rearranges the content into a two-column layout while preserving the original spacing and proportions.

## Style Guide

### Colors

#### Primary

| Color | HSL |
|--------|-----|
| Red | `hsl(4, 100%, 67%)` |

#### Neutral

| Color | HSL |
|--------|-----|
| Blue 800 | `hsl(234, 29%, 20%)` |
| Blue 700 | `hsl(235, 18%, 26%)` |
| Grey | `hsl(0, 0%, 58%)` |
| White | `hsl(0, 0%, 100%)` |

### Typography

**Body Copy**

- Paragraph font size: **16px**

**Font**

- **Family:** [Roboto](https://fonts.google.com/specimen/Roboto)
- **Weights:** 400, 700

> The project uses locally hosted Roboto font files through `@font-face` instead of loading the font from Google Fonts.

## Project Structure

```text
├── assets
│   ├── fonts
│   │   ├── LICENSE.txt
│   │   ├── Roboto-Bold.ttf
│   │   └── Roboto-Regular.ttf
│   └── images
│       ├── favicon-32x32.png
│       ├── icon-list.svg
│       ├── icon-success.svg
│       ├── illustration-sign-up-desktop.svg
│       ├── illustration-sign-up-mobile.svg
│       ├── illustration-sign-up-tablet.svg
│       └── preview.png
├── script
│   └── script.js
├── style
│   ├── style.css
│   ├── style.css.map
│   └── style.scss
├── index.html
└── README.md
```

## Form Validation

The project uses the browser's built-in HTML5 validation API while adding custom UI feedback.

When the form is submitted:

- Valid email → Displays the success screen.
- Invalid email → Shows an error message and highlights the input.

The validation logic is implemented with JavaScript:

```javascript
if (email.validity.valid && email.value !== '') {
    successCard.classList.remove('hidden');
    signUpCard.classList.add('hidden');
    userEmail.textContent = email.value;
} else {
    errorMessage.classList.remove('hidden');
    email.classList.add('invalid');
}
```

This combines native validation with custom styling.

## Success State

After a successful submission, the interface switches from the sign-up form to a dedicated success screen.

The submitted email is inserted dynamically:

```javascript
userEmail.textContent = email.value;
```

The **Dismiss message** button resets the interface by:

- Hiding the success screen.
- Showing the form again.
- Clearing the email field.
- Removing validation styling.
- Resetting the displayed email.

## Responsive Images

The project uses the `<picture>` element to serve different illustrations for each breakpoint.

```html
<picture>
  <source media="(min-width: 1024px)"
          srcset="./assets/images/illustration-sign-up-desktop.svg">
  <source media="(min-width: 768px)"
          srcset="./assets/images/illustration-sign-up-tablet.svg">
  <img
    src="./assets/images/illustration-sign-up-mobile.svg"
    alt="Sign up illustration"
  >
</picture>
```

This ensures each device receives the most appropriate asset.

## Local Fonts

Instead of loading fonts from Google Fonts, the project uses locally hosted Roboto font files through `@font-face`.

```scss
@font-face {
    font-family: 'Roboto';
    src: url('../assets/fonts/Roboto-Regular.ttf');
}
```

This improves asset consistency and allows the project to work independently of external font requests.

## SCSS

The project uses **SCSS** as the primary stylesheet source.

The `style.scss` file is compiled into `style.css`, while `style.css.map` is included to improve debugging between the source SCSS and the generated CSS.

SCSS nesting is used throughout the project to keep related styles grouped together.

Example:

```scss
.sign-up-form {
    input {
        &.invalid {
            border: 1px solid var(--red);
            color: var(--red);
        }
    }
}
```

This keeps component styles organized and easier to maintain.

## What I Practiced

Through this project, I practiced:

- Building a responsive multi-state interface.
- Using the HTML5 Form Validation API with custom UI feedback.
- Managing UI state transitions with Vanilla JavaScript.
- Creating personalized success messages.
- Resetting application state after user interactions.
- Serving responsive illustrations with the `<picture>` element.
- Loading local fonts with `@font-face`.
- Organizing styles using SCSS nesting and CSS Custom Properties.
- Creating responsive layouts across mobile, tablet, and desktop breakpoints.

## Author

- GitHub - [@shrigel](https://github.com/shrigel)
- Frontend Mentor - [@shrigel](https://www.frontendmentor.io/profile/shrigel)