<img width="1906" height="954" alt="image" src="https://github.com/user-attachments/assets/636e0ffd-63a6-40f6-a0ca-69f467e05db9" /># Campus Books — Online Bookstore Project

## Project Overview

For this group project, we developed two online bookstore websites for college students to browse textbooks, search for books, review book details, manage a shopping cart, and try a demo checkout. The goal was to create a straightforward bookstore experience while practicing web development, GitHub collaboration, user experience design, testing, and peer feedback.

Our group created two versions:

- **Version A — undergrad.**, developed by Ceren Salem.
- **Version B — Campus Books**, developed by Jeshan F. Ahmad.

After reviewing both versions and the features described in our project plan, **Version A (undergrad.) is the preferred version for the final project**. It provides a more complete set of book-discovery features, including search suggestions, subject filters, individual book details, and a cart that remains saved after a page reload.

## Project Plan

The group's original project goals, user stories, responsibilities, planned testing, and website feature descriptions are documented in the project plan:

[Group Project Plan — Online Bookstore Websites](https://github.com/JeshanFAhmad/group-project/blob/main/Plan.md)

The plan describes both website versions and the shared goal of helping students find books, manage selections, and complete a simulated checkout. It also identifies the group's responsibilities and the areas we intended to test, including navigation, search, cart behavior, checkout, responsive design, visual design, and accessibility.

## Website Versions

### Version A — undergrad. (Ceren Salem)

- **Live website:** [https://cs0759.github.io/Group-Business-A/](https://cs0759.github.io/Group-Business-A/)
- **GitHub repository:** [https://github.com/cs0759/Group-Business-A](https://github.com/cs0759/Group-Business-A)
<img width="1906" height="948" alt="image" src="https://github.com/user-attachments/assets/28f08eb6-f141-487f-87eb-467e1caddbab" />
<img width="1906" height="954" alt="image" src="https://github.com/user-attachments/assets/6c07a70b-8e95-46c7-bf15-4c99a0948ed9" />
<img width="411" height="953" alt="image" src="https://github.com/user-attachments/assets/1fe617ad-5ccf-4886-bc7a-18fba124ad91" />



Version A is an online bookstore concept focused on college students and affordable reading materials. Its features include:

- A catalog of 10 selected books.
- Search by title, author, or ISBN, with live suggestions.
- Subject filters for Psychology, Technology, Philosophy, and Literature.
- Individual book detail views.
- A shopping cart with quantity controls.
- Cart information saved in the browser using localStorage.
- A demo checkout with shipping and simulated payment options.
- An order confirmation screen.

### Version B — Campus Books (Jeshan F. Ahmad)

- **Live website:** [https://jeshanfahmad.github.io/textbook-store/](https://jeshanfahmad.github.io/textbook-store/)
- **GitHub repository:** [https://github.com/JeshanFAhmad/textbook-store](https://github.com/JeshanFAhmad/textbook-store)
<img width="1907" height="949" alt="image" src="https://github.com/user-attachments/assets/37234fb4-69d9-4db5-8014-370de38ee890" />
<img width="949" height="856" alt="image" src="https://github.com/user-attachments/assets/f1f74c03-a70a-41c1-99e0-11e6fe247db5" />
<img width="804" height="706" alt="image" src="https://github.com/user-attachments/assets/eecd012a-9a00-427d-be80-2dbbaf65f24a" />



Version B is an online bookstore designed to help students find and organize college textbooks. Its features include:

- A homepage introducing the bookstore.
- A collection of textbook listings.
- Search functionality for textbooks, subjects, and authors.
- A shopping cart displaying selected books.
- Quantity controls and cart totals.
- A separate checkout page.
- An order summary and demo order confirmation.

Both websites are hosted through GitHub Pages. Their checkout experiences are demonstrations only; neither website processes real payments or fulfills actual orders.

## Preferred Version and Reason for Selection

**Version A — undergrad. is the selected and preferred version.**

The main reason for choosing Version A is that its features support the customer's task of finding a specific book and preparing an order in a more detailed way. In addition to displaying a book catalog and shopping cart, it supports searches by title, author, and ISBN, live search suggestions, subject filtering, and individual book detail pages. Its cart also uses browser localStorage, allowing selected items to remain available after reloading the page.

Version B includes the main bookstore workflow as well, with textbook listings, search, a cart, quantity controls, and a separate checkout page. I also made improvements to its product cards and branding. However, when comparing the documented features against the project's goal of helping students discover and organize books, Version A offers a stronger overall set of book-browsing and selection features.

This is a project selection based on the features and work documented in our repositories and project plan. It should not be presented as the result of an independent outside-user study: we did not complete testing with an outside reviewer.

## My Contributions

I developed and maintained Version B, Campus Books, managed its GitHub repository, and reviewed Ceren's Version A website. I also contributed to the group's comparison by testing the other version and documenting suggestions through GitHub Issues.

### Campus Books Improvements

I used feedback issues to improve the presentation and identity of Version B:

- **Issue #1 — Improve Product Cards:** [View issue](https://github.com/JeshanFAhmad/textbook-store/issues/1)  
  I improved the product cards to make the book listings more consistent and organized.

- **Issue #2 — Develop a Stronger Brand Identity:** [View issue](https://github.com/JeshanFAhmad/textbook-store/issues/2)  
  I worked on the website's branding and visual identity to create a more recognizable and consistent appearance.

The changes are documented in these commits:

- [Product card improvements](https://github.com/JeshanFAhmad/textbook-store/commit/976436d165176aaadff35ae544416cecbe7f3caf)
- [Branding improvements](https://github.com/JeshanFAhmad/textbook-store/commit/273fc6f6770cc3cb67122b9d67a5d60941b768be)

### Presentation Contribution

I also contributed to the group presentation:

[IS-117 Group Presentation — Campus Books Section](https://docs.google.com/presentation/d/104DgkHz3X8TMpuPuFM8ffxqvUJkqswmgMIuHZStcXOg/edit?slide=id.h5fab5a324be9e2b3_0_1012#slide=id.h5fab5a324be9e2b3_0_1012)
<img width="1196" height="673" alt="image" src="https://github.com/user-attachments/assets/ca031a50-d2d3-4adc-b66a-46070a64f463" />


## Peer Feedback and Testing

Ceren and I tested each other's websites and documented suggestions through GitHub Issues.

For Version A, undergrad., I suggested improvements to the search experience and navigation:

- [Issue #3 — Search suggestions](https://github.com/cs0759/Group-Business-A/issues/3)
- [Issue #4 — Preserve search filters when returning from book details](https://github.com/cs0759/Group-Business-A/issues/4)

Ceren addressed these suggestions by improving the search messages and preserving selected filters when users return from a book detail view. These changes made it easier for customers to continue browsing without having to repeat their previous selections.

The group also planned testing around navigation, search, cart actions, checkout, responsive layouts, visual design, and accessibility. The project plan identifies Timothy Bailey as a group member who helps test both websites and contribute feedback.

The testing and feedback documented for this project came from group members. We did not complete a separate test with an outside reviewer, so the preferred-version decision is based on the available features and group review rather than independent customer testing.

## AI Assistance

AI assistance was used to help review feedback, identify possible improvements, and organize project documentation. Suggestions were considered before deciding what to implement. The websites, repository changes, and project decisions are documented in the project repositories and the group project plan.

## What I Learned

This project gave me experience developing and maintaining a website, managing a GitHub repository, publishing through GitHub Pages, and using peer feedback to improve a product. It also helped me compare two different approaches to the same customer task.

One important lesson was that a bookstore website needs more than a working cart and checkout page. Search quality, filters, book details, saved selections, visual organization, and clear navigation all affect how easily a customer can find and manage books.

I selected Version A, undergrad., as the preferred project version because its documented book-discovery and cart features provide a more complete experience for the intended audience. If the project continued, the next step would be to have students outside the group try the same task on Version A, observe where they encounter difficulty, and use their feedback to make further improvements.
