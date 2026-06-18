import { useRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoState';

export default function TodoItem({ item }) {
  const [todoList, setTodoList] = useRecoilState(todoListState);
  const index = todoList.findIndex((listItem) => listItem.id === item.id);

  const toggleItemCompletion = () => {
    const newList = [...todoList];
    newList[index] = { ...item, isComplete: !item.isComplete };
    setTodoList(newList);
  };

  const deleteItem = () => {
    const newList = [...todoList];
    newList.splice(index, 1);
    setTodoList(newList);
  };

  return (
    <li className={`todo-item ${item.isComplete ? 'completed' : ''}`}>
      <div className="todo-content" onClick={toggleItemCompletion}>
        <span>{item.isComplete ? '✅' : '⬜'}</span>
        <span className="todo-text">{item.text}</span>
      </div>
      <button className="btn-delete" onClick={deleteItem}>
        Excluir
      </button>
    </li>
  );
}