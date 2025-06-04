# TimeTracker - Kanban Task Management with Time Tracking

A modern, responsive task management application built with Next.js 15, featuring Kanban-style boards and integrated time tracking capabilities.

## ✨ Features

- **Kanban Board Interface**: Organize tasks across To Do, In Progress, In Review, and Done columns
- **Time Tracking**: Start/stop timers for tasks and track time spent with automatic duration calculation
- **Task Management**: Create, edit, and delete tasks with rich metadata
- **Priority System**: Low, Medium, High, and Urgent priority levels with color coding
- **Tags & Categories**: Organize tasks with custom tags
- **Due Dates**: Set and track task deadlines
- **Time Estimation**: Estimate and compare actual vs. estimated hours
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Live updates across the application

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), React 18, TypeScript
- **Styling**: TailwindCSS with custom components
- **Database**: MongoDB with Prisma ORM (configured as replica set for transactions)
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Form Management**: React Hook Form with Zod validation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (installed via Homebrew)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd timetracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   
   MongoDB is already installed and configured! The project includes:
   - MongoDB Community Edition
   - Replica set configuration for transactions
   - Helper scripts for service management

   **Start MongoDB:**
   ```bash
   ./scripts/mongo-service.sh start
   ```

   **Check status:**
   ```bash
   ./scripts/mongo-service.sh status
   ```

4. **Initialize the database**
   ```bash
   npm run setup
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js 15 App Router
│   ├── api/               # API routes
│   │   ├── boards/        # Board management
│   │   ├── tasks/         # Task CRUD operations
│   │   └── time-entries/  # Time tracking
│   ├── globals.css        # Global styles with TailwindCSS
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # React functional components
│   ├── AddTaskForm.tsx   # Task creation form
│   ├── KanbanBoard.tsx   # Main board component
│   └── TaskCard.tsx      # Individual task display
├── lib/                  # Utilities
│   └── prisma.ts         # Database client
├── prisma/               # Database schema
│   └── schema.prisma     # Prisma schema with MongoDB models
├── scripts/              # Helper scripts
│   ├── setup-db.js       # Database initialization
│   └── mongo-service.sh   # MongoDB service management
├── types/                # TypeScript types
│   └── index.ts          # Application types
├── mongod.conf           # MongoDB configuration
└── README.md
```

## 🎯 Usage

### Creating Tasks

1. Click the "+" button in any column
2. Fill in task details:
   - **Title**: Required task name
   - **Description**: Optional detailed description
   - **Priority**: Low, Medium, High, or Urgent
   - **Estimated Hours**: Time estimation for planning
   - **Due Date**: Optional deadline
   - **Tags**: Custom labels for organization

### Time Tracking

1. Click the "Start" button on any task card
2. Work on your task
3. Click "Stop" to end the timer
4. View accumulated time on the task card
5. Compare actual vs. estimated time

### Managing Tasks

- **Move Tasks**: Change status using the dropdown on each card
- **Edit Tasks**: Click on task titles to expand details
- **View Progress**: Monitor time spent vs. estimated time
- **Organize**: Use tags and priorities to stay organized

### Board Management

- Create multiple boards for different projects
- Switch between boards using the header dropdown
- Each board maintains its own set of tasks and columns

## 🔧 MongoDB Management

Use the included helper script to manage MongoDB:

```bash
# Start MongoDB
./scripts/mongo-service.sh start

# Stop MongoDB
./scripts/mongo-service.sh stop

# Restart MongoDB
./scripts/mongo-service.sh restart

# Check status
./scripts/mongo-service.sh status

# Initialize replica set (one-time setup)
./scripts/mongo-service.sh init
```

## 📡 API Endpoints

### Boards
- `GET /api/boards` - List all boards with tasks and time entries
- `POST /api/boards` - Create a new board

### Tasks
- `GET /api/tasks` - List all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

### Time Entries
- `GET /api/time-entries` - List time entries (optionally filtered by task)
- `POST /api/time-entries` - Create a new time entry

## 🗄 Database Schema

The application uses three main models:

- **Board**: Contains multiple tasks
- **Task**: Individual work items with status, priority, and time tracking
- **TimeEntry**: Records of time spent on tasks with automatic duration calculation

## 🎨 Customization

### Adding New Task Statuses

1. Update the `TaskStatus` enum in `types/index.ts`
2. Add the new status to the columns array in `KanbanBoard.tsx`
3. Update the select options in `TaskCard.tsx`

### Styling

The application uses TailwindCSS with custom component classes defined in `globals.css`. You can customize:

- Colors by updating the Tailwind config
- Component styles in the CSS file
- Individual component styling in their respective files

## 🧪 Testing

Test the API endpoints directly:

```bash
# Get all boards
curl http://localhost:3000/api/boards

# Create a task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","boardId":"YOUR_BOARD_ID"}'

# Create a time entry
curl -X POST http://localhost:3000/api/time-entries \
  -H "Content-Type: application/json" \
  -d '{"taskId":"YOUR_TASK_ID","startTime":"2025-06-04T10:00:00Z","endTime":"2025-06-04T11:00:00Z"}'
```

## 🚀 Production Deployment

For production deployment:

1. Set up MongoDB Atlas or a production MongoDB instance
2. Update the `DATABASE_URL` in your environment variables
3. Run `npm run build` to build the application
4. Deploy to your preferred platform (Vercel, Netlify, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.

## 🆘 Support

If you encounter any issues:

1. Check that MongoDB is running: `./scripts/mongo-service.sh status`
2. Verify the database connection: `npm run setup`
3. Check the development server: `npm run dev`

For additional help, please open an issue on the repository. 