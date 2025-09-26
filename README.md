# WEB103 Project 1 - *Houston Hidden Gems*

Submitted by: **Fatima Tanvir**

About this web app: **A Node.js/Express web application that showcases hidden gems and secret spots around Houston. Features a beautiful Houston-themed design with space city colors, interactive filtering, detailed gem pages, and a creative 404 page. Built with vanilla HTML, CSS, JavaScript, and PicoCSS framework.**

Time spent: **6** hours

## Required Features

The following **required** functionality is completed:

<!-- Make sure to check off completed functionality below -->
- [X] **The web app uses only HTML, CSS, and JavaScript without a frontend framework**
- [X] **The web app displays a title** - "Hidden Gems: Secret Spots Around Houston"
- [X] **The web app displays at least five unique list items, each with at least three displayed attributes (such as title, text, and image)** - 8 gems with name, category, neighborhood, cost level, and description
- [X] **The user can click on each item in the list to see a detailed view of it, including all database fields**
  - [X] **Each detail view should be a unique endpoint, such as `localhost:3000/gems/buffalo-bayou-cistern` and `localhost:3000/gems/smither-park`**
  - [X] *Note: Each gem has a unique URL like `/gems/buffalo-bayou-cistern` with all gem attributes displayed*
- [X] **The web app serves an appropriate 404 page when no matching route is defined** - Creative Houston-themed 404 page with space city humor
- [X] **The web app is styled using PicoCSS** - Base framework with custom Houston-themed styling

The following **optional** features are implemented:

- [X] **The web app displays items in a unique format, such as cards rather than lists or animated list items** - Beautiful card-based layout with hover animations and smooth transitions

The following **additional** features are implemented:

- [X] **Interactive category filtering** - Filter gems by category (All, Culture, Art, Nature, Food, History)
- [X] **Houston-themed design** - Space city color palette with deep blues, warm oranges, and bayou teals
- [X] **Responsive design** - Mobile-friendly layout that works on all screen sizes
- [X] **Share functionality** - Share individual gems with friends via native sharing or copy link
- [X] **Smooth animations** - Card hover effects, page transitions, and loading animations
- [X] **Creative 404 page** - Houston-themed error page with space city humor and fun facts
- [X] **Rich gem data** - 8 detailed Houston gems with insider tips, best times to visit, and accessibility info
- [X] **Professional navigation** - Back buttons, breadcrumbs, and intuitive user flow

## Video Walkthrough

**Note: please be sure to show the unique URLs for each detailed view in your walkthrough!**

Here's a walkthrough of implemented required features:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />



### Key URLs to Show in Walkthrough:
- Main page: `http://localhost:3000/`
- Buffalo Bayou Cistern: `http://localhost:3000/gems/buffalo-bayou-cistern`
- Smither Park: `http://localhost:3000/gems/smither-park`
- 404 page: `http://localhost:3000/nonexistent-page`

## Notes

### Technical Implementation:
- **Backend**: Node.js with Express.js server handling routing and data management
- **Frontend**: Vanilla HTML, CSS, and JavaScript with PicoCSS framework
- **Data Storage**: In-memory JavaScript array (no database required)
- **Styling**: Custom Houston-themed CSS with space city color palette
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

### Key Features Implemented:
1. **Dynamic Routing**: Express server handles `/gems/:slug` pattern for individual gem pages
2. **Template System**: HTML templates with placeholder replacement for dynamic content
3. **Interactive Filtering**: Client-side JavaScript for category-based gem filtering
4. **Share Functionality**: Native Web Share API with fallback to clipboard copy
5. **Creative 404**: Houston-themed error page with space city humor and local facts

### Houston Gems Featured:
- Buffalo Bayou Cistern (Underground art installation)
- Smither Park (Mosaic wonderland)
- Market Square Park Tunnels (Historic downtown tunnels)
- Truck Yard Houston (Quirky outdoor bar)
- McGovern Centennial Gardens (Japanese garden)
- Heights Mercantile (Local food hall)
- Rosemont Bridge (Skyline photography spot)
- The Orange Show (Folk art monument)

### Development Experience:
This project was built using modern web development practices with a focus on clean, maintainable code. The modular file structure makes it easy to add new gems or features. The Houston theme creates a unique, local identity that celebrates the city's space heritage and cultural diversity.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation & Running
1. Clone or download this repository
2. Navigate to the project directory: `cd Houston-Hidden-Gems`
3. Install dependencies: `npm install`
4. Start the server: `npm start`
5. Open your browser to: `http://localhost:3000`

### Development Mode
For development with auto-restart: `npm run dev`

## License

Copyright 2024 Fatima Tanvir

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.