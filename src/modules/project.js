export class Project {
    constructor(name) {
        this.id = Date.now().toString();   // date in ms
        this.name = name;
        this.todos = [];
    }

    addTodo(todo) {
        this.todos.push(todo);
    }

    removeTodo(todoId) {
        this.todos = this.todos.filter(todo => todo.id !== todoId);// fiter creates new array with ele that pass the test
    }

    getTodo(todoId) {
        return this.todos.find(todo => todo.id === todoId);
    }
}