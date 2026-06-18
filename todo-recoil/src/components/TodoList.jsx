import { useRecoilValue } from 'recoil';
import { filteredTodoListState } from '../selectors/todoSelectors';
import TodoItem from './TodoItem';
import TodoCreator from './TodoCreator';
import TodoFilters from './TodoFilters';

export default function TodoList() {
  const todoList = useRecoilValue(filteredTodoListState);

  return (
    <div className="app-container">
      <h2>Minhas Tarefas</h2>
      <TodoCreator />
      <TodoFilters />
      
      <ul className="todo-list">
        {todoList.map((todoItem) => (
          <TodoItem key={todoItem.id} item={todoItem} />
        ))}
      </ul>
    </div>
  );
}