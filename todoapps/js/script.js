document.addEventListener('DOMContentLoaded', function () {
    const submitForm = document.getElementById('form');
    
    submitForm.addEventListener('submit', function (event) {
      event.preventDefault(); // Mencegah reload halaman
      addTodo();
    });
  });
  
  const todos = [];
  const RENDER_EVENT = 'render-todo';
  
  function generateId() {
    return +new Date();
  }
  
  function generateTodoObject(id, task, timestamp, isCompleted) {
    return {
      id,
      task,
      timestamp,
      isCompleted
    };
  }
  
  function addTodo() {
    const textTodo = document.getElementById('title').value;
    const timestamp = document.getElementById('date').value;
  
    const generatedID = generateId();
    const todoObject = generateTodoObject(generatedID, textTodo, timestamp, false);
    todos.push(todoObject);
  
    document.dispatchEvent(new Event(RENDER_EVENT));
  }
  
  document.addEventListener(RENDER_EVENT, function () {
    console.log(todos); // Menampilkan todos di console
  });
  

  //Yang harus dilakukan
  function makeTodo(todoObject) {
    const textTitle = document.createElement('h2');
    textTitle.innerText = todoObject.task;
  
    const textTimestamp = document.createElement('p');
    textTimestamp.innerText = todoObject.timestamp;
  
    const textContainer = document.createElement('div');
    textContainer.classList.add('inner');
    textContainer.append(textTitle, textTimestamp);
  
    const container = document.createElement('div');
    container.classList.add('item', 'shadow');
    container.append(textContainer);
    container.setAttribute('id', `todo-${todoObject.id}`);
  
    if (todoObject.isCompleted) {
      const undoButton = document.createElement('button');
      undoButton.classList.add('undo-button');
      undoButton.addEventListener('click', function () {
        undoTaskFromCompleted(todoObject.id);
      });
  
      const trashButton = document.createElement('button');
      trashButton.classList.add('trash-button');
      trashButton.addEventListener('click', function () {
        removeTaskFromCompleted(todoObject.id);
      });
  
      container.append(undoButton, trashButton);
    } else {
      const checkButton = document.createElement('button');
      checkButton.classList.add('check-button');
      checkButton.addEventListener('click', function () {
        addTaskToCompleted(todoObject.id);
      });
  
      container.append(checkButton);
    }
  
    return container;
  }

  document.addEventListener(RENDER_EVENT, function () {
    const uncompletedTODOList = document.getElementById('todos');
    uncompletedTODOList.innerHTML = '';
  
    for (const todoItem of todos) {
      const todoElement = makeTodo(todoItem);
      if (!todoItem.isCompleted) {
        uncompletedTODOList.append(todoElement);
      }
    }
  });

  function addTaskToCompleted(todoId) {
    const todoTarget = findTodo(todoId);
  
    if (todoTarget == null) return;
  
    todoTarget.isCompleted = true;
    document.dispatchEvent(new Event(RENDER_EVENT));
  }

  function findTodo(todoId) {
    for (const todoItem of todos) {
      if (todoItem.id === todoId) {
        return todoItem;
      }
    }
    return null;
  }

  function undoTaskFromCompleted(todoId) {
    const todoTarget = findTodo(todoId);
  
    if (todoTarget == null) return;
  
    todoTarget.isCompleted = false;
    document.dispatchEvent(new Event(RENDER_EVENT));
  }

  function removeTaskFromCompleted(todoId) {
    const todoIndex = findTodoIndex(todoId);
  
    if (todoIndex === -1) return;
  
    todos.splice(todoIndex, 1);
    document.dispatchEvent(new Event(RENDER_EVENT));
  }
  
  function findTodoIndex(todoId) {
    for (const index in todos) {
      if (todos[index].id === todoId) {
        return index;
      }
    }
    return -1;
  }

  
// Yang sudah dilakukan
function saveData() {
    localStorage.setItem('TODOS', JSON.stringify(todos));
  }

  function loadDataFromStorage() {
    const serializedData = localStorage.getItem('TODOS');
    if (serializedData !== null) {
      todos = JSON.parse(serializedData);
      document.dispatchEvent(new Event(RENDER_EVENT));
    }
  }

  function addTaskToCompleted(todoId) {
    const todoTarget = findTodo(todoId);
  
    if (todoTarget == null) return;
  
    todoTarget.isCompleted = true;
    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData(); // Menyimpan data setelah perubahan
  }  

  document.addEventListener('DOMContentLoaded', function () {
    if (localStorage.getItem('TODOS') !== null) {
      loadDataFromStorage();
    }
  });

  
  