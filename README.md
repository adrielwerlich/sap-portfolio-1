# SAP Portfolio Project

A comprehensive portfolio application showcasing modern SAP development practices using SAP UI5/Fiori for frontend and SAP CAP (Cloud Application Programming Model) for backend services.

## 🚀 Features

- **SAP UI5/Fiori Frontend**: Responsive web application with modern SAP Fiori design
- **SAP CAP Backend**: Cloud Application Programming model with OData v4 services  
- **Multi-language Support**: Internationalization (i18n) with English, Portuguese (PT), and Portuguese Brazil (PT-BR)
- **Portfolio Showcase**: Display projects, skills, and professional experience
- **Sample Data**: Pre-configured CSV data for projects, skills, and experience
- **Modern UI Components**: Dynamic page layout with icon tab bars and responsive tables

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (v8 or higher)  
- [@sap/cds-dk](https://cap.cloud.sap/) (SAP CAP Development Kit)
- [@ui5/cli](https://sap.github.io/ui5-tooling/) (UI5 CLI for frontend development)

## 🛠️ Installation

1. **Install required global packages:**
   ```powershell
   npm install -g @sap/cds-dk
   npm install -g @ui5/cli
   ```

2. **Clone the repository:**
   ```powershell
   git clone https://github.com/adrielwerlich/sap-portfolio-1.git
   cd sap-portfolio-1
   ```

3. **Install project dependencies:**
   ```powershell
   # Root dependencies
   npm install
   
   # Backend dependencies
   cd backend
   npm install
   
   # Frontend dependencies
   cd ../frontend
   npm install
   ```

## 🚀 Getting Started

### Backend (CAP Service)

1. **Navigate to backend directory:**
   ```powershell
   cd backend
   ```

2. **Deploy database schema:**
   ```powershell
   cds deploy --to sqlite
   ```

3. **Start the CAP service:**
   ```powershell
   cds serve all --with-mocks --in-memory --port 3333
   ```

   The backend service will be available at: `http://localhost:3333`

### Frontend (UI5 Application)

1. **Navigate to frontend directory:**
   ```powershell
   cd frontend
   ```

2. **Start the UI5 development server:**
   ```powershell
   ui5 serve --port 8080
   ```
   
   Or alternatively use a simple HTTP server:
   ```powershell
   npx http-server webapp -p 8080 -c-1
   ```

   The frontend application will be available at: `http://localhost:8080`

## 🏗️ Project Structure

```
sap-portfolio-1/
├── backend/                        # SAP CAP Backend
│   ├── db/
│   │   ├── schema.cds             # Data model definitions
│   │   └── data/
│   │       ├── init.js            # Sample data initialization
│   │       ├── PortfolioService-Projects.csv
│   │       ├── PortfolioService-Skills.csv
│   │       └── PortfolioService-Experience.csv
│   ├── srv/
│   │   ├── portfolio-service.cds  # Service definitions
│   │   └── portfolio-service.js   # Service implementation
│   ├── package.json
│   ├── tsconfig.json
│   └── memory                     # In-memory database files
├── frontend/                       # SAP UI5/Fiori Frontend
│   ├── webapp/
│   │   ├── controller/
│   │   │   └── Main.controller.js # Main controller
│   │   ├── view/
│   │   │   └── Main.view.xml      # Main view
│   │   ├── model/
│   │   │   └── models.js          # Model initialization
│   │   ├── css/
│   │   │   └── style.css          # Custom styles
│   │   ├── i18n/
│   │   │   ├── i18n.properties    # Base internationalization
│   │   │   ├── i18n_en.properties # English translations
│   │   │   ├── i18n_pt.properties # Portuguese translations
│   │   │   └── i18n_pt_BR.properties # Portuguese Brazil translations
│   │   ├── Component.js           # UI5 Component
│   │   ├── Component-preload.js.backup # Preload bundle (backup)
│   │   ├── manifest.json          # Application descriptor
│   │   └── index.html             # Application entry point
│   ├── ui5.yaml                   # UI5 configuration
│   ├── package.json
│   └── tsconfig.json
├── package.json                    # Root package configuration
└── README.md
```

## 📊 Data Model

### Entities

- **Projects**: Portfolio projects with title, description, technology, status, and dates
- **Skills**: Technical skills with proficiency levels and experience years
- **Experience**: Professional experience with company details and technologies
- **ProjectSkills**: Many-to-many relationship between projects and skills

### Services

- **PortfolioService**: OData v4 service exposing portfolio data
  - `/Projects` - Read-only access to projects
  - `/Skills` - Read-only access to skills
  - `/Experience` - Read-only access to experience
  - `/ProjectSkills` - Read-only access to project-skill relationships

## 🎨 UI Features

- **Dynamic Page Layout**: Modern SAP Fiori design with collapsible header
- **Icon Tab Bar**: Organized content in tabs (Projects, Skills, Experience)
- **Responsive Tables**: Data display with sorting and filtering capabilities
- **Status Indicators**: Visual status representation with colors
- **Interactive Elements**: Click handlers and navigation support

## 🔧 Available Scripts

### Root Level
- `npm start` - Start both backend and frontend concurrently
- `npm run build` - Build both backend and frontend
- `npm test` - Run tests for both backend and frontend

### Backend
- `npm start` - Start CAP service
- `npm run watch` - Start CAP service in watch mode
- `npm run build` - Build CAP service
- `npm run deploy` - Deploy database schema

### Frontend
- `npm start` - Start UI5 development server
- `npm run build` - Build UI5 application for production
- `npm test` - Run frontend tests

## 🚀 Development

### Adding New Features

1. **Backend Changes:**
   - Modify `db/schema.cds` for data model changes
   - Update `srv/portfolio-service.cds` for service definitions
   - Implement business logic in `srv/portfolio-service.js`

2. **Frontend Changes:**
   - Update views in `webapp/view/`
   - Modify controllers in `webapp/controller/`
   - Add custom styles in `webapp/css/style.css`

### Testing the Application

1. **Start the backend service:**
   ```powershell
   cd backend
   cds serve all --with-mocks --in-memory --port 3333
   ```

2. **Test the backend endpoints:**
   - Service metadata: `http://localhost:3333/$metadata`
   - Projects: `http://localhost:3333/odata/v4/PortfolioService/Projects`
   - Skills: `http://localhost:3333/odata/v4/PortfolioService/Skills`
   - Experience: `http://localhost:3333/odata/v4/PortfolioService/Experience`

3. **Start the frontend application:**
   ```powershell
   cd frontend
   ui5 serve --port 8080
   ```

4. **Access the UI5 application at:** `http://localhost:8080`

### Troubleshooting

- If you see 404 errors for i18n files, ensure all language-specific properties files exist
- If the Component fails to load, check that Component-preload.js is not conflicting with Component.js
- For UI5 serve issues, try using a simple HTTP server: `npx http-server webapp -p 8080 -c-1`

## 🌟 Technologies Used

- **SAP CAP**: Cloud Application Programming Model
- **SAP UI5**: Enterprise-ready web development framework
- **SAP Fiori**: Design system for enterprise applications
- **TypeScript**: Type-safe JavaScript development
- **OData v4**: RESTful API protocol
- **SQLite**: Lightweight database for development
- **Express**: Web application framework for Node.js

## 📝 License

This project is licensed under the Apache 2.0 License - see the package.json files for details.

## 🤝 Contributing

This is a portfolio project demonstrating SAP development capabilities. Feel free to use it as a reference for your own SAP development projects.

## � Known Issues

- Component preload files may conflict with development - backup or remove `Component-preload.js` during development
- UI5 serve may fail if middleware dependencies are missing - use alternative HTTP server
- Backend service requires proper port configuration (default: 3333)

## �📞 Support & Resources

For questions about SAP development:
- [SAP Community](https://community.sap.com/)
- [SAP CAP Documentation](https://cap.cloud.sap/)
- [SAP UI5 Documentation](https://ui5.sap.com/)
- [UI5 Tooling](https://sap.github.io/ui5-tooling/)
