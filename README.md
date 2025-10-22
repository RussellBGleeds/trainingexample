# DevOps Work Item Generator

An interactive web-based solution for generating DevOps work items from a list of requirements. This tool helps you quickly create a hierarchical structure of Epics, Features, User Stories, and Tasks that can be exported as a CSV file for import into your DevOps platform.

## Features

- **Interactive Input**: Enter your requirements as a list of items
- **Automatic Hierarchy Generation**: Converts items into proper DevOps work item hierarchy
  - Epics (high-level initiatives)
  - Features (major functionality)
  - User Stories (user-focused requirements)
  - Tasks (actionable work items)
- **Summary View**: See all generated work items in a clear, organized format
- **CSV Export**: Download the complete hierarchy as a CSV file ready for import into Azure DevOps, Jira, or other DevOps platforms

## Usage

1. Open `index.html` in your web browser
2. Enter your items (one per line or comma-separated)
3. Click "Generate DevOps Roadmap"
4. Review the generated hierarchy
5. Click "Download CSV" to export the data

## File Structure

```
.
├── README.md           # This file
├── index.html          # Main application interface
├── styles.css          # Styling
└── app.js             # Application logic
```

## CSV Format

The exported CSV includes the following columns:
- Work Item Type (Epic, Feature, User Story, Task)
- Title
- Description
- Parent ID
- ID
- Priority
- State

This format is compatible with most DevOps platforms for bulk import.

## Technologies

- Pure HTML5, CSS3, and JavaScript (no dependencies required)
- Client-side only (no server needed)
- Works offline

## Getting Started

Simply open `index.html` in any modern web browser. No installation or build process required.
