import {LitElement, html, css} from 'lit';

/**
 * A comprehensive todo app component built with Lit v3
 * Demonstrates reactive properties, event handling, lists, and styling
 *
 * @element todo-app
 */
export class TodoApp extends LitElement {
  static properties = {
    _todos: {state: true},
    _filter: {state: true},
    _nextId: {state: true},
  };

  static styles = css`
    :host {
      display: block;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    }

    h1 {
      text-align: center;
      color: #333;
      font-size: 3rem;
      font-weight: 100;
      margin-bottom: 10px;
    }

    .app-container {
      background: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      border-radius: 8px;
      overflow: hidden;
    }

    .input-section {
      display: flex;
      padding: 16px;
      background: #f9f9f9;
      border-bottom: 1px solid #e0e0e0;
    }

    #newTodoInput {
      flex: 1;
      padding: 12px 16px;
      font-size: 16px;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      outline: none;
      transition: border-color 0.3s;
    }

    #newTodoInput:focus {
      border-color: #4CAF50;
    }

    button {
      padding: 12px 24px;
      margin-left: 8px;
      font-size: 16px;
      font-weight: 500;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.3s, transform 0.1s;
    }

    button:hover {
      transform: translateY(-1px);
    }

    button:active {
      transform: translateY(0);
    }

    .add-button {
      background-color: #4CAF50;
      color: white;
    }

    .add-button:hover {
      background-color: #45a049;
    }

    .add-button:disabled {
      background-color: #cccccc;
      cursor: not-allowed;
      transform: none;
    }

    .filter-section {
      display: flex;
      justify-content: center;
      gap: 8px;
      padding: 12px 16px;
      background: #f5f5f5;
      border-bottom: 1px solid #e0e0e0;
    }

    .filter-button {
      padding: 8px 16px;
      background: white;
      color: #666;
      font-size: 14px;
    }

    .filter-button:hover {
      background: #e8e8e8;
    }

    .filter-button.active {
      background: #4CAF50;
      color: white;
    }

    .todo-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .todo-item {
      display: flex;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid #e0e0e0;
      transition: background-color 0.2s;
    }

    .todo-item:hover {
      background-color: #fafafa;
    }

    .todo-item:last-child {
      border-bottom: none;
    }

    .todo-checkbox {
      width: 20px;
      height: 20px;
      margin-right: 16px;
      cursor: pointer;
    }

    .todo-text {
      flex: 1;
      font-size: 16px;
      color: #333;
      user-select: none;
      cursor: pointer;
    }

    .todo-text.completed {
      text-decoration: line-through;
      color: #999;
    }

    .delete-button {
      padding: 6px 12px;
      background: #f44336;
      color: white;
      font-size: 14px;
    }

    .delete-button:hover {
      background: #da190b;
    }

    .stats {
      padding: 12px 16px;
      background: #f9f9f9;
      text-align: center;
      color: #666;
      font-size: 14px;
    }

    .clear-completed {
      margin-top: 8px;
      padding: 8px 16px;
      background: #ff9800;
      color: white;
      font-size: 14px;
    }

    .clear-completed:hover {
      background: #e68900;
    }

    .empty-state {
      padding: 40px 16px;
      text-align: center;
      color: #999;
      font-size: 18px;
    }

    .empty-state::before {
      content: '✓';
      display: block;
      font-size: 64px;
      margin-bottom: 16px;
      opacity: 0.3;
    }
  `;

  constructor() {
    super();
    this._todos = [];
    this._filter = 'all'; // 'all', 'active', 'completed'
    this._nextId = 1;
  }

  render() {
    const filteredTodos = this._getFilteredTodos();
    const stats = this._getStats();

    return html`
      <h1>todos</h1>
      <div class="app-container">
        <div class="input-section">
          <input
            id="newTodoInput"
            type="text"
            placeholder="What needs to be done?"
            @keypress=${this._handleKeyPress}
            aria-label="New todo item"
          >
          <button
            class="add-button"
            @click=${this._addTodo}
            ?disabled=${!this._getInputValue()}
          >
            Add
          </button>
        </div>

        ${this._todos.length > 0 ? html`
          <div class="filter-section">
            <button
              class="filter-button ${this._filter === 'all' ? 'active' : ''}"
              @click=${() => this._setFilter('all')}
            >
              All (${this._todos.length})
            </button>
            <button
              class="filter-button ${this._filter === 'active' ? 'active' : ''}"
              @click=${() => this._setFilter('active')}
            >
              Active (${stats.active})
            </button>
            <button
              class="filter-button ${this._filter === 'completed' ? 'active' : ''}"
              @click=${() => this._setFilter('completed')}
            >
              Completed (${stats.completed})
            </button>
          </div>
        ` : ''}

        ${filteredTodos.length > 0
          ? html`
              <ul class="todo-list">
                ${filteredTodos.map(
                  (todo) => html`
                    <li class="todo-item">
                      <input
                        type="checkbox"
                        class="todo-checkbox"
                        .checked=${todo.completed}
                        @change=${() => this._toggleTodo(todo.id)}
                        aria-label="Mark as ${todo.completed ? 'incomplete' : 'complete'}"
                      >
                      <span
                        class="todo-text ${todo.completed ? 'completed' : ''}"
                        @click=${() => this._toggleTodo(todo.id)}
                      >
                        ${todo.text}
                      </span>
                      <button
                        class="delete-button"
                        @click=${() => this._deleteTodo(todo.id)}
                        aria-label="Delete todo"
                      >
                        Delete
                      </button>
                    </li>
                  `
                )}
              </ul>
            `
          : this._todos.length > 0
          ? html`
              <div class="empty-state">
                No ${this._filter} todos
              </div>
            `
          : html`
              <div class="empty-state">
                No todos yet. Add one above!
              </div>
            `}

        ${this._todos.length > 0 ? html`
          <div class="stats">
            <div>
              ${stats.active} ${stats.active === 1 ? 'item' : 'items'} left
            </div>
            ${stats.completed > 0 ? html`
              <button
                class="clear-completed"
                @click=${this._clearCompleted}
              >
                Clear completed (${stats.completed})
              </button>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  /**
   * Get the current input value
   */
  _getInputValue() {
    const input = this.renderRoot?.querySelector('#newTodoInput');
    return input?.value.trim() || '';
  }

  /**
   * Handle keypress events in the input field
   */
  _handleKeyPress(e) {
    if (e.key === 'Enter') {
      this._addTodo();
    }
  }

  /**
   * Add a new todo item
   */
  _addTodo() {
    const text = this._getInputValue();

    if (!text) {
      return;
    }

    // Use immutable data pattern to trigger reactive update
    this._todos = [
      ...this._todos,
      {
        id: this._nextId++,
        text: text,
        completed: false,
      }
    ];

    // Clear the input
    const input = this.renderRoot?.querySelector('#newTodoInput');
    if (input) {
      input.value = '';
    }

    // Dispatch custom event
    this.dispatchEvent(new CustomEvent('todo-added', {
      detail: { text },
      bubbles: true,
      composed: true,
    }));
  }

  /**
   * Toggle a todo's completed status
   */
  _toggleTodo(id) {
    // Use immutable data pattern
    this._todos = this._todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );

    const todo = this._todos.find(t => t.id === id);
    this.dispatchEvent(new CustomEvent('todo-toggled', {
      detail: { id, completed: todo.completed },
      bubbles: true,
      composed: true,
    }));
  }

  /**
   * Delete a todo item
   */
  _deleteTodo(id) {
    const todo = this._todos.find(t => t.id === id);

    // Use immutable data pattern
    this._todos = this._todos.filter(t => t.id !== id);

    this.dispatchEvent(new CustomEvent('todo-deleted', {
      detail: { id, text: todo.text },
      bubbles: true,
      composed: true,
    }));
  }

  /**
   * Set the current filter
   */
  _setFilter(filter) {
    this._filter = filter;

    this.dispatchEvent(new CustomEvent('filter-changed', {
      detail: { filter },
      bubbles: true,
      composed: true,
    }));
  }

  /**
   * Get filtered todos based on current filter
   */
  _getFilteredTodos() {
    switch (this._filter) {
      case 'active':
        return this._todos.filter(todo => !todo.completed);
      case 'completed':
        return this._todos.filter(todo => todo.completed);
      default:
        return this._todos;
    }
  }

  /**
   * Get statistics about todos
   */
  _getStats() {
    return {
      total: this._todos.length,
      active: this._todos.filter(t => !t.completed).length,
      completed: this._todos.filter(t => t.completed).length,
    };
  }

  /**
   * Clear all completed todos
   */
  _clearCompleted() {
    const completedCount = this._todos.filter(t => t.completed).length;

    // Use immutable data pattern
    this._todos = this._todos.filter(todo => !todo.completed);

    this.dispatchEvent(new CustomEvent('completed-cleared', {
      detail: { count: completedCount },
      bubbles: true,
      composed: true,
    }));
  }
}

customElements.define('todo-app', TodoApp);
