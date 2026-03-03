import { useEffect, useState } from 'react'
import AddTask from './components/AddTasks'
import Tasks from './components/Tasks'


function App() {
  //useState guarda as informações da minha lista 
  const [tasks, setTasks] = useState([
    {
        id: 1,
        title: 'Estudar Programação', 
        description: 'Estudar programação para desenvolvimento profissional',
        isCompleted:false,
    },
    {
        id: 2,
        title: 'Estudar Programação', 
        description: 'Estudar programação para desenvolvimento profissional',
        isCompleted:false,
    },
  ]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  //depois irei trocar e fazer a parte que aprendi no curso de fastapi
  useEffect(() => {
        //ou const fetchTasks = async () => {}
    async function fetchTasks() 
    {
          // Chamar a API
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', {
        method: 'GET',
      });
        // Pegar os dados que ela retorna 
      const data = await response.json();
        //Armazenar/Persistir esses dados no state 
      setTasks(data);
      }
        fetchTasks();
    }, [])


  // Função para alterar o estado de uma tarefa
  // taskId vem do meu button de Tasks, ele é apenas um nme que dei para receber o valor que o bão enviou
  function onTaskClick(taskId) {
    //.map percorre cada item do meu array e cria o novo array newTasks
    const newTasks = tasks.map (task => {
      if(task.id === taskId) {
        // ... é um Spread Operator, ...task cria um novo objeto, onde copia todas as propriedades da tarefa para esse novo objeto
        return{...task, isCompleted: !task.isCompleted}
      }
      return task;
    });
    setTasks(newTasks);
  }

  // Adicionar uma nova tarefa 
  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: tasks.length + 1,
      title,
      description,
      isCompleted: false
    };
    setTasks([...tasks, newTask])
  }

  function onDeleteTaskClick (taskId) {
    const newTasks = tasks.filter(task => task.id != taskId)
    setTasks(newTasks);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-white font-bold flex justify-center">Gerenciador de Tarefas</h1>
        <AddTask onAddTaskSubmit={onAddTaskSubmit}/>
        <Tasks tasks = {tasks} onTaskClick={onTaskClick} 
        onDeleteTaskClick={onDeleteTaskClick} />
      </div>
    </div>
  );
}

export default App;
