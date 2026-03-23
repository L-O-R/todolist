# To-Do List Application

A simple, clean To-Do List application built with React and plain CSS. This app allows users to add, delete, and mark tasks as completed, with data persistence using browser localStorage.

## Features

1. **Add task**: Enter a new task in the input field and click "Add Task" or press Enter.
2. **Delete Task**: Remove tasks using the "Delete" button next to each task.
3. **Show task list**: Display all tasks in a clean, organized list.
4. **Mark task as completed**: Check the checkbox to mark a task as completed or uncompleted.
5. **Show completed tasks differently**: Completed tasks are displayed with a strikethrough and grayed-out text.
6. **Store tasks in local storage**: All tasks are saved to localStorage and persist after page refresh.

## Technologies Used

- **React**: Functional components with hooks (useState, useEffect).
- **CSS**: Plain CSS for styling, no external frameworks.
- **localStorage**: For client-side data persistence.

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.

### Installation

1. Clone the repository or download the project files.
2. Navigate to the project directory:
   ```
   cd todo
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm run dev
   ```
5. Open your browser and go to `http://localhost:5173` (or the port shown in the terminal).

### Building for Production

To build the app for production:

```
npm run build
```

To preview the production build:

```
npm run preview
```

## Code Structure

### App.jsx

The main component containing all the logic for the To-Do List:

- **State Management**: Uses `useState` for tasks and new task input.
- **Effects**: `useEffect` hooks for loading from and saving to localStorage.
- **Functions**:
  - `addTask`: Adds a new task to the list.
  - `deleteTask`: Removes a task by ID.
  - `toggleComplete`: Toggles the completed status of a task.
- **JSX**: Renders the input field, add button, and task list.

### App.css

Contains all the styling for the application:

- **Layout**: Flexbox for responsive design.
- **Colors and Fonts**: Clean, modern appearance.
- **Interactions**: Hover effects and focus states.
- **Completed Tasks**: Strikethrough and color changes for completed items.

## Usage

1. Type a task in the input field.
2. Click "Add Task" or press Enter to add it.
3. Check the box next to a task to mark it as completed.
4. Click "Delete" to remove a task.
5. Refresh the page - your tasks will still be there!

## Best Practices Followed

- Functional components with React hooks.
- Proper state management.
- Key props for list items.
- Event handling for user interactions.
- Separation of concerns (logic in JS, styling in CSS).
- Responsive design.
- Accessibility considerations (proper input types, labels implied by placeholders).

## Future Enhancements

- Edit existing tasks.
- Task categories or priorities.
- Due dates.
- Drag and drop reordering.
- Dark mode toggle.
