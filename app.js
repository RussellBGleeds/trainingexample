// DevOps Work Item Generator
// Main application logic

class DevOpsGenerator {
    constructor() {
        this.workItems = [];
        this.idCounter = 1000;
        this.priorities = ['High', 'Medium', 'Low'];
        this.states = ['New', 'Active', 'Resolved', 'Closed'];

        // Initialize event listeners
        this.initEventListeners();
    }

    initEventListeners() {
        document.getElementById('generateBtn').addEventListener('click', () => this.generateRoadmap());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadCSV());

        // Allow Enter key in textarea to add new line (default behavior)
        document.getElementById('itemsInput').addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.generateRoadmap();
            }
        });
    }

    parseInput(input) {
        // Parse input - handle both newline and comma-separated items
        let items = [];

        // First, try splitting by newlines
        const lines = input.split('\n').map(line => line.trim()).filter(line => line);

        // If we have lines, process them
        if (lines.length > 0) {
            lines.forEach(line => {
                // Check if line contains commas (comma-separated list)
                if (line.includes(',')) {
                    const commaSeparated = line.split(',').map(item => item.trim()).filter(item => item);
                    items.push(...commaSeparated);
                } else {
                    items.push(line);
                }
            });
        }

        return items;
    }

    generateRoadmap() {
        const input = document.getElementById('itemsInput').value.trim();

        if (!input) {
            alert('Please enter at least one item to generate a roadmap.');
            return;
        }

        const items = this.parseInput(input);

        if (items.length === 0) {
            alert('Please enter valid items to generate a roadmap.');
            return;
        }

        const autoAssignTasks = document.getElementById('autoAssignTasks').checked;
        const includePriority = document.getElementById('includePriority').checked;

        // Reset
        this.workItems = [];
        this.idCounter = 1000;

        // Generate the hierarchy
        this.createHierarchy(items, autoAssignTasks, includePriority);

        // Display results
        this.displayResults();

        // Show results section
        document.getElementById('resultsSection').classList.remove('hidden');

        // Scroll to results
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    }

    createHierarchy(items, autoAssignTasks, includePriority) {
        // Strategy: Group items into epics (every 3-5 items), then create features, stories, and tasks

        const itemsPerEpic = 4; // Average items per epic
        const numEpics = Math.ceil(items.length / itemsPerEpic);

        for (let epicIndex = 0; epicIndex < numEpics; epicIndex++) {
            const epicStartIndex = epicIndex * itemsPerEpic;
            const epicEndIndex = Math.min(epicStartIndex + itemsPerEpic, items.length);
            const epicItems = items.slice(epicStartIndex, epicEndIndex);

            // Create Epic
            const epic = this.createWorkItem(
                'Epic',
                `${this.getEpicName(epicIndex + 1)}: ${epicItems[0]}`,
                `High-level initiative covering ${epicItems.length} major features`,
                null,
                includePriority ? this.assignPriority(0) : null
            );

            this.workItems.push(epic);

            // Create Features for each item in this epic
            epicItems.forEach((item, featureIndex) => {
                const feature = this.createWorkItem(
                    'Feature',
                    item,
                    `Implementation of ${item} functionality`,
                    epic.id,
                    includePriority ? this.assignPriority(featureIndex) : null
                );

                this.workItems.push(feature);

                // Create User Stories for each feature
                const stories = this.generateUserStories(item, feature.id, includePriority);
                this.workItems.push(...stories);

                // Create Tasks for each user story if enabled
                if (autoAssignTasks) {
                    stories.forEach(story => {
                        const tasks = this.generateTasks(story, includePriority);
                        this.workItems.push(...tasks);
                    });
                }
            });
        }
    }

    createWorkItem(type, title, description, parentId, priority) {
        const id = this.idCounter++;
        return {
            id: id,
            type: type,
            title: title,
            description: description,
            parentId: parentId,
            priority: priority,
            state: 'New'
        };
    }

    getEpicName(index) {
        const epicNames = [
            'Foundation',
            'Core Capabilities',
            'Enhancement',
            'Advanced Features',
            'Optimization',
            'Integration',
            'Security',
            'Performance'
        ];
        return epicNames[(index - 1) % epicNames.length];
    }

    assignPriority(index) {
        // Assign priorities in a pattern
        const pattern = ['High', 'High', 'Medium', 'Medium', 'Low'];
        return pattern[index % pattern.length];
    }

    generateUserStories(featureName, parentId, includePriority) {
        const stories = [];

        // Generate 2-3 user stories per feature
        const storyTemplates = [
            {
                title: `User can access ${featureName}`,
                description: `As a user, I want to access ${featureName} so that I can utilize its functionality`
            },
            {
                title: `User can configure ${featureName}`,
                description: `As a user, I want to configure ${featureName} settings so that I can customize it to my needs`
            },
            {
                title: `User receives feedback from ${featureName}`,
                description: `As a user, I want to receive clear feedback from ${featureName} so that I know if my actions were successful`
            }
        ];

        // Pick 2 stories for each feature
        const numStories = 2;
        for (let i = 0; i < numStories; i++) {
            const template = storyTemplates[i % storyTemplates.length];
            const story = this.createWorkItem(
                'User Story',
                template.title,
                template.description,
                parentId,
                includePriority ? this.assignPriority(i) : null
            );
            stories.push(story);
        }

        return stories;
    }

    generateTasks(story, includePriority) {
        const tasks = [];

        // Generate 3-4 tasks per user story
        const taskTemplates = [
            'Design and create UI components',
            'Implement backend API endpoints',
            'Write unit tests',
            'Update documentation',
            'Perform code review',
            'Test integration'
        ];

        const numTasks = 3;
        for (let i = 0; i < numTasks; i++) {
            const taskTitle = taskTemplates[i % taskTemplates.length];
            const task = this.createWorkItem(
                'Task',
                `${taskTitle} for ${story.title}`,
                `Technical task: ${taskTitle}`,
                story.id,
                includePriority ? 'Medium' : null
            );
            tasks.push(task);
        }

        return tasks;
    }

    displayResults() {
        // Update stats
        const epics = this.workItems.filter(item => item.type === 'Epic');
        const features = this.workItems.filter(item => item.type === 'Feature');
        const stories = this.workItems.filter(item => item.type === 'User Story');
        const tasks = this.workItems.filter(item => item.type === 'Task');

        document.getElementById('epicCount').textContent = epics.length;
        document.getElementById('featureCount').textContent = features.length;
        document.getElementById('storyCount').textContent = stories.length;
        document.getElementById('taskCount').textContent = tasks.length;

        // Display work items hierarchy
        const displayContainer = document.getElementById('workItemsDisplay');
        displayContainer.innerHTML = '';

        // Display epics and their children
        epics.forEach(epic => {
            const epicElement = this.createWorkItemElement(epic);
            displayContainer.appendChild(epicElement);
        });
    }

    createWorkItemElement(workItem) {
        const container = document.createElement('div');
        container.className = 'work-item-group';

        const itemDiv = document.createElement('div');
        itemDiv.className = 'work-item';

        const headerDiv = document.createElement('div');
        headerDiv.className = 'work-item-header';

        const titleDiv = document.createElement('div');
        titleDiv.className = 'work-item-title';
        titleDiv.textContent = workItem.title;

        const metaDiv = document.createElement('div');
        metaDiv.className = 'work-item-meta';

        // Work item type badge
        const typeSpan = document.createElement('span');
        typeSpan.className = `work-item-type type-${workItem.type.toLowerCase().replace(' ', '-')}`;
        typeSpan.textContent = workItem.type;
        metaDiv.appendChild(typeSpan);

        // Priority badge
        if (workItem.priority) {
            const prioritySpan = document.createElement('span');
            prioritySpan.className = `priority-badge priority-${workItem.priority.toLowerCase()}`;
            prioritySpan.textContent = workItem.priority;
            metaDiv.appendChild(prioritySpan);
        }

        // Work item ID
        const idSpan = document.createElement('span');
        idSpan.className = 'work-item-id';
        idSpan.textContent = `#${workItem.id}`;
        metaDiv.appendChild(idSpan);

        headerDiv.appendChild(titleDiv);
        headerDiv.appendChild(metaDiv);

        const descDiv = document.createElement('div');
        descDiv.className = 'work-item-description';
        descDiv.textContent = workItem.description;

        itemDiv.appendChild(headerDiv);
        itemDiv.appendChild(descDiv);
        container.appendChild(itemDiv);

        // Add children recursively
        const children = this.workItems.filter(item => item.parentId === workItem.id);
        if (children.length > 0) {
            const childrenContainer = document.createElement('div');
            childrenContainer.className = 'child-items';

            children.forEach(child => {
                const childElement = this.createWorkItemElement(child);
                childrenContainer.appendChild(childElement);
            });

            container.appendChild(childrenContainer);
        }

        return container;
    }

    downloadCSV() {
        if (this.workItems.length === 0) {
            alert('No work items to download. Please generate a roadmap first.');
            return;
        }

        // Create CSV content
        const headers = ['ID', 'Work Item Type', 'Title', 'Description', 'Parent ID', 'Priority', 'State'];
        const rows = [headers];

        this.workItems.forEach(item => {
            rows.push([
                item.id,
                item.type,
                `"${item.title.replace(/"/g, '""')}"`, // Escape quotes
                `"${item.description.replace(/"/g, '""')}"`,
                item.parentId || '',
                item.priority || '',
                item.state
            ]);
        });

        const csvContent = rows.map(row => row.join(',')).join('\n');

        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', `devops-roadmap-${Date.now()}.csv`);
        link.style.visibility = 'hidden';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DevOpsGenerator();
});
