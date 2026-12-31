## api
- POST `/api/auth/register` : name, email, password, track (`web dev` or `data analysis`).
- POST `/api/auth/login` : email and password; returns token.
- GET `/api/auth/me` : current user (Bearer token).
- GET `/api/tasks` : registered track tasks with personal statuses (Bearer token).
- GET `/api/tasks/:id` : task details (Bearer token).
- PUT `/api/tasks/:id` : update personal status (Bearer token).

- GET `/api/admin/tasks` : List task definitions
- POST `/api/admin/tasks` : Create a task
- PUT `/api/admin/tasks/:id` : Edit a task
- DELETE `/api/admin/tasks/:id` :	Delete a task

# note
Admins can be assigned byy  changing a registered account's role in users.json file.


### TechBridge Intern Management Platform
## Project Description
The TechBridge Intern Management Platform is a full-stack web application developed as the final project of my 30-day Web Development internship with TechBridge Services. It provides a central place for interns to explore the Data Analytics and Web Development tracks, view their internship roadmap, discover practical challenges and track their individual task progress. Administrators can manage the tasks available to interns.
Technologies Used
- HTML5 and CSS3 : page structure, styling and responsive design
- JavaScript : interactive interfaces, DOM manipulation and progress calculations
- Fetch API : communication between the frontend and backend
- Node.js and Express.js : backend and REST API
- JSON : local data persistence
- JWT (JSON Web Token) and bcryptjs : authentication and password hashing
- Local Storage : theme preference and authentication token
Main Features
- Responsive homepage and learning programs pages.
- Interactive 30-day internship roadmap with two tracks and date-based task highlighting.
- Challenge Hub with track, difficulty and keyword filters and detailed challenge descriptions.
- User registration, login, logout and role-based access.
- Personal intern dashboard with task search, status filters and task details.
- Individual task completion tracking, automatic current-task scheduling and dynamic progress indicators.
- Admin dashboard for viewing, adding, editing and deleting task definitions for both tracks.
- Interactive technology explorer introducing modern frontend and backend technologies.
- Consistent navigation, light/dark mode and saved theme preferences.
- API loading, error and success feedback.
How to Run the Project
Prerequisites
Install Node.js and npm. The frontend uses plain HTML, CSS and JavaScript, so it does not require a frontend build.
1. Set up the backend
Open the project root in a terminal, then run:
cd backend
npm install
Create a file named .env inside the backend folder using .env.example as a template. Generate a secret by running:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
Copy the generated value into the .env file:
JWT_SECRET=your_generated_secret
If the following private data files are missing after cloning, create them inside the backend folder:
- users.json : with an initial value of [].
- progress.json : with an initial value of {}.
Do not overwrite these files if they already contain account or progress data.
2. Start the backend
From the backend folder, run:
npm start
<!-- The server runs at http://localhost:3000. -->
3. Start the frontend
Open the complete project folder in VS Code and use Live Server to open frontend/index.html. Serving the project root ensures that the shared assets folder is accessible.

Alternatively, with Python installed, open another terminal at the project root and run:
python -m http.server 5500
Then visit http://localhost:5500/frontend/index.html in your browser.

Register an account, choose a learning track and sign in to access the intern dashboard.
4. Access the admin dashboard
Register an account normally. To provision a local administrator, stop the backend, find the registered account in backend/users.json, and change its role from intern to admin. Restart the backend and sign in again. The account will be directed to the admin dashboard automatically.

Admin access is enforced by the backend; public registration cannot assign the admin role.
Project Structure
techbridge-project/
├── assets/
│   ├── images/
│   └── screenshots/
├── frontend/
│   ├── index.html
│   ├── programs.html
│   ├── internship.html
│   ├── challenges.html
│   ├── dashboard.html
│   ├── admin.html
│   ├── login.html
│   ├── register.html
│   ├── styles/
│   ├── scripts/
│   └── data/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── users.js
│   ├── data/
│   │   └── tasks.json
│   ├── users.json
│   ├── progress.json
│   ├── .env.example
│   └── package.json
└── README.md
- frontend/ contains the website pages, reusable styles, JavaScript interactions and static challenge/technology information.
- backend/ contains the Express server, API routes, authentication middleware, task definitions and individual account/progress data.
- assets/ contains shared images and project screenshots.

# task 1 dev note
My design idea was to create a clean, modern, and professional website that represents TechBridge and its purpose. I built a responsive homepage using HTML5 and CSS3, including sections for the programs, internship opportunities, application, and community. I learned how to organize HTML elements properly, style different sections using CSS, hover effects, and make the website responsive across different screen sizes. One challenge I encountered was styling decorative elements, especially in the hero section as well as adjusting the layout for mobile devices while keeping the design consistent and easy to navigate.

# task 2 dev note
I built on my previous TechBridge homepage by creating a dedicated Programs page while maintaining the same colours, fonts, and overall design. I presented Data Analytics and Web Development in separate sections, highlighting their descriptions, relevant skills, and expandable FAQs to help visitors understand each program better. I learned more about reusing CSS styles across multiple pages, organizing HTML elements, using `<details>` and `<summary>` for interactive content, and adjusting layouts for different screen sizes. One challenge I encountered was arranging the FAQs differently on desktop and mobile while maintaining a consistent layout, as well as fixing overlapping elements in the mobile navigation.

# task 3 dev note
I chose to present the eight internship tasks using a vertical timeline, showing each task's title, introduction day, difficulty level, and description. I chose this layout because it makes it easier for interns to follow their progress from beginner tasks to more advanced projects. I learned more about using Flexbox, expandable HTML elements, responsive layouts, and basic JavaScript to highlight the current task based on the internship start date. One challenge I encountered was keeping the timeline markers properly aligned on smaller screens and fihuring out the best way to use JavaScript to identify the current task correctly.

# task 4 dev note
I structured the Data Analytics and Web Development tracks using the same timeline layout, allowing visitors to explore either track without leaving the page. I used JavaScript to switch between the tracks by updating the displayed tasks whenever a visitor clicks a track button. I stored the task information in two separate arrays containing objects with each task's title, day, difficulty level, and description. Through this task, I learned more about JavaScript variables, arrays, objects, functions, event listeners, conditional statements, and DOM manipulation. One challenge I encountered was maintaining the previous date-based task highlighting and filtering functionality while switching between tracks. I solved this by updating the JavaScript to recalculate task statuses and reapply the selected filter whenever a different track is displayed.

# task 5 dev note
For this task, I created an interactive Challenge Hub containing 20 practical challenges across the Web Development and Data Analytics tracks. I used JavaScript arrays and objects to store challenge information and dynamically display challenge cards. I implemented track and difficulty filters to help users find suitable challenges. I also added a modal that displays detailed information about each challenge without navigating to another page. I reused existing styles and components to maintain consistency across the website. This task improved my understanding of DOM manipulation, event listeners and dynamic content rendering.

# task 6 dev note
For this task, I developed an interactive dashboard that allows interns to track their internship progress. I implemented a task management system that allows users to mark tasks as completed or incomplete, with progress indicators updating automatically. I added track selection for Web Development and Data Analytics, allowing each track to maintain independent progress using Local Storage. I also implemented task status filters, task detail modals and an interactive technology explorer. To improve the visual experience, I replaced the welcome section image with a code editor featuring floating technology cards and CSS animations. Throughout the development process, I reused existing components and styles to reduce code duplication. This task strengthened my understanding of JavaScript, state management, data persistence and responsive design.

# task 7 dev note
For this task, I extended my existing TechBridge internship dashboard by integrating a backend using Node.js and Express. I developed REST API endpoints to retrieve internship tasks, view individual task details and update task statuses. I also implemented JSON-based data persistence and connected the frontend to the backend using the Fetch API. This task helped me strengthen my understanding of REST APIs, asynchronous JavaScript, frontend-backend communication and error handling.

# task 8 dev note
For the final task, I combined the features developed throughout the internship into a complete TechBridge Intern Management Platform. I improved the existing dashboard and Challenge Hub by adding search functionality, dark mode and persistent user preferences using Local Storage. I also implemented user registration, authentication and role-based access in order to allow interns to track their individual progress and admins to manage internship tasks. I extended the backend API to support creating, retrieving, updating and deleting tasks, as extras. One challenge I encountered was integrating the new features while maintaining a consistent design and preserving existing functionality. I approached this by reusing existing components, styles and functions wherever possible. This task strengthened my understanding of full-stack development, authentication, authorization, API integration and code organization.