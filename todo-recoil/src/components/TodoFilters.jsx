import { useRecoilState } from 'recoil';
import { todoListFilterState } from '../atoms/todoState';

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(todoListFilterState);

  return (
    <div className="todo-filters">
      <span>Exibir:</span>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="Todas">Todas as tarefas</option>
        <option value="Concluídas">Concluídas</option>
        <option value="Pendentes">Pendentes</option>
      </select>
    </div>
  );
}