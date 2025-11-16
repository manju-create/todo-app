import { App } from './modules/app.js';
import { DOM } from './modules/dom.js';
import './styles/style.css';

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded, initializing app...');
    
    const app = new App();
    const dom = DOM;

    console.log('App created:', app);
    console.log('Projects:', app.projects);
    console.log('Current project:', app.currentProject);

    // Only add sample data if no todos exist AND current project exists
    if (app.currentProject && app.currentProject.todos.length === 0) {
        console.log('Adding sample todos...');
        
        // Add sample todos one by one with error handling
        try {
            const todo1 = app.addTodoToCurrent({
                title: 'Welcome to Todo App!',
                description: 'This is your first todo',
                dueDate: new Date().toISOString().split('T')[0],
                priority: 'high',
                notes: 'You can edit me by clicking on this todo!'
            });
            console.log('First todo added:', todo1);
            
            const todo2 = app.addTodoToCurrent({
                title: 'Create a new project',
                description: 'Try creating different projects',
                dueDate: new Date().toISOString().split('T')[0],
                priority: 'medium',
                notes: ''
            });
            console.log('Second todo added:', todo2);
        } catch (error) {
            console.error('Error adding sample todos:', error);
        }
    }

    // Set up event listeners
    console.log('Setting up event listeners...');
    dom.setupEventListeners(app);

    // Initial render
    console.log('Rendering initial view...');
    dom.renderProjects(app);
    dom.renderTodos(app);

    // Make app available globally for debugging
    window.app = app;
    window.dom = dom;
    
    console.log('✅ Todo App initialized successfully!');
});