# Lit v3 Todo App

A comprehensive, production-ready todo application built with Lit v3 using vanilla JavaScript (no TypeScript or decorators). This example demonstrates best practices and patterns from the official Lit v3 documentation.

## Features

- ✅ Add, complete, and delete todos
- ✅ Filter todos (All, Active, Completed)
- ✅ Clear all completed todos
- ✅ Real-time statistics
- ✅ Custom event dispatching
- ✅ Accessible UI with ARIA labels
- ✅ Responsive design
- ✅ Beautiful, modern styling

## Demo

Open `index.html` in a web browser to see the app in action. The demo includes:
- A fully functional todo app
- Live event log showing custom events
- Documentation of features and patterns used

## Files

- **todo-app.js** - The main todo app web component
- **index.html** - Demo page with documentation and event logging
- **README.md** - This file

## Lit v3 Patterns Demonstrated

### 1. Component Definition (JavaScript)

```javascript
export class TodoApp extends LitElement {
  static properties = {
    _todos: {state: true},
    _filter: {state: true},
  };
}

customElements.define('todo-app', TodoApp);
```

Uses `static properties` instead of TypeScript decorators, making it pure JavaScript.

### 2. Internal Reactive State

```javascript
static properties = {
  _todos: {state: true},  // Internal state, no attribute
  _filter: {state: true},
};
```

The `state: true` option creates reactive properties that don't have corresponding attributes.

### 3. Styling with Shadow DOM

```javascript
static styles = css`
  :host {
    display: block;
    max-width: 600px;
  }

  .todo-item {
    padding: 16px;
  }
`;
```

Scoped styles using the `css` tagged template literal.

### 4. Template Rendering

```javascript
render() {
  return html`
    <h1>todos</h1>
    <ul class="todo-list">
      ${this._todos.map(todo => html`
        <li>${todo.text}</li>
      `)}
    </ul>
  `;
}
```

Uses `html` tagged template literals with embedded JavaScript expressions.

### 5. Declarative Event Listeners

```javascript
html`
  <button @click=${this._addTodo}>Add</button>
  <input @keypress=${this._handleKeyPress}>
`
```

The `@event` syntax automatically binds event listeners and handles `this` context.

### 6. Immutable Data Patterns

```javascript
// ✅ Good - Creates new array, triggers update
this._todos = [...this._todos, newTodo];

// ✅ Good - Creates new array with modifications
this._todos = this._todos.map(todo =>
  todo.id === id ? { ...todo, completed: !todo.completed } : todo
);

// ❌ Bad - Mutates array, won't trigger update
this._todos.push(newTodo);
```

Using immutable patterns ensures reactive updates work correctly.

### 7. Conditional Rendering

```javascript
render() {
  return html`
    ${this._todos.length > 0
      ? html`<ul>${this._renderTodos()}</ul>`
      : html`<div class="empty-state">No todos</div>`
    }
  `;
}
```

Using ternary operators for conditional content.

### 8. Custom Events

```javascript
this.dispatchEvent(new CustomEvent('todo-added', {
  detail: { text },
  bubbles: true,    // Event bubbles up the DOM
  composed: true,   // Event crosses shadow DOM boundary
}));
```

Dispatching custom events that work with Shadow DOM.

### 9. List Rendering with map()

```javascript
${this._todos.map(todo => html`
  <li class="todo-item">
    <span>${todo.text}</span>
  </li>
`)}
```

Efficiently renders lists by mapping data to templates.

### 10. Property Bindings

```javascript
html`
  <input
    .checked=${todo.completed}    <!-- Property binding with . -->
    ?disabled=${!hasInput}        <!-- Boolean attribute with ? -->
  >
`
```

- `.property` - Binds to JavaScript property
- `?attribute` - Toggles boolean attribute

## Usage

### Basic Usage

```html
<!DOCTYPE html>
<html>
<head>
  <script type="module" src="https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js"></script>
  <script type="module" src="./todo-app.js"></script>
</head>
<body>
  <todo-app></todo-app>
</body>
</html>
```

### With Event Listeners

```javascript
const todoApp = document.querySelector('todo-app');

todoApp.addEventListener('todo-added', (e) => {
  console.log('Todo added:', e.detail.text);
});

todoApp.addEventListener('todo-toggled', (e) => {
  console.log('Todo toggled:', e.detail.id, e.detail.completed);
});

todoApp.addEventListener('todo-deleted', (e) => {
  console.log('Todo deleted:', e.detail.id);
});

todoApp.addEventListener('filter-changed', (e) => {
  console.log('Filter changed:', e.detail.filter);
});

todoApp.addEventListener('completed-cleared', (e) => {
  console.log('Cleared completed:', e.detail.count);
});
```

### With npm

If you want to use this in a project with npm:

```bash
npm install lit
```

Then import in your JavaScript:

```javascript
import {LitElement, html, css} from 'lit';
```

## Custom Events API

The component dispatches the following custom events:

| Event Name | Detail | Description |
|------------|--------|-------------|
| `todo-added` | `{text: string}` | Fired when a new todo is added |
| `todo-toggled` | `{id: number, completed: boolean}` | Fired when a todo is toggled |
| `todo-deleted` | `{id: number, text: string}` | Fired when a todo is deleted |
| `filter-changed` | `{filter: string}` | Fired when the filter changes |
| `completed-cleared` | `{count: number}` | Fired when completed todos are cleared |

All events use `bubbles: true` and `composed: true`, so they can be heard outside the shadow DOM.

## Browser Support

Works in all modern browsers that support:
- ES6 modules
- Web Components
- Shadow DOM
- Custom Elements

## Key Takeaways

1. **Use JavaScript, not TypeScript** - This example shows you can build powerful Lit apps without TypeScript
2. **Immutable data patterns** - Always create new arrays/objects instead of mutating
3. **Internal state** - Use `state: true` for properties that shouldn't be attributes
4. **Declarative events** - The `@event` syntax is cleaner than `addEventListener`
5. **Custom events** - Use `bubbles` and `composed` for events to cross shadow DOM
6. **Shadow DOM styling** - Styles are scoped and won't leak out
7. **Accessibility** - Always include ARIA labels for interactive elements

## Learning Resources

- [Lit Documentation](https://lit.dev/docs/v3/)
- [Reactive Properties](https://lit.dev/docs/v3/components/properties/)
- [Templates](https://lit.dev/docs/v3/templates/overview/)
- [Events](https://lit.dev/docs/v3/components/events/)
- [Styling](https://lit.dev/docs/v3/components/styles/)

## License

This example is part of the Lit documentation and is provided for educational purposes.
