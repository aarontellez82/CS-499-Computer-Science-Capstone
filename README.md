# Travlr Getaways Website – Search Box Enhancement

## Project Overview
The Travlr Getaways website is a travel-focused web application that provides users with information about travel destinations, packages, and other travel-related content. This repository contains enhancements to the original website, most notably the addition of a **search box** feature that allows users to quickly find destinations and packages from the entire site.

The project demonstrates full-stack development skills, including Software Design and Engineering, Algorithms and Data Structures, Databases.

## Features and Enhancements
- **Search Box Functionality**: Users can type queries to search for destinations, locations, and packages. The search supports case-insensitive and partial matching to provide flexible results.
- **Dynamic and Static Rendering**: Search results are displayed dynamically using **Handlebars templates** (`views/travel.hbs`), and static HTML ensuring a consistent user experience.
- **MongoDB Integration**: All website data is stored in a **MongoDB database** and accessed via **Mongoose**. This allows the search box to query the entire site in real-time.
- **Consistent Front-End Design**: The search box is styled using `public/css/style.css` and integrated into both `index.html` and `travel.html` for a consistent look and feel.
- **Error Handling**: Invalid or empty search results are displayed with user-friendly messages via Handlebars partials (`views/partials/error.hbs`).

## Technologies Used
- **Front-End**: HTML, CSS, JavaScript, Handlebars
- **Back-End**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
