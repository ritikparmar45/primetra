import { useEffect, useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { getTasks, createTask, updateTask, deleteTask, getProfile } from '../services/api';

const Dashboard = () => {
    const { user: authUser, logout } = useContext(AuthContext);
    const [user, setUser] = useState(authUser);
    const [tasks, setTasks] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '' });
    const [isEditing, setIsEditing] = useState(false);
    const [currentTaskId, setCurrentTaskId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch profile specific for dashboard display if needed, 
                // or just rely on AuthContext if it persisted user. 
                // Since AuthContext resets on refresh, we fetch here.
                const { data: userData } = await getProfile();
                setUser(userData);

                const { data: tasksData } = await getTasks();
                setTasks(tasksData);
            } catch (error) {
                console.error(error);
                if (error.response && error.response.status === 401) {
                    logout();
                }
            }
        };
        fetchData();
    }, [logout]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                const { data } = await updateTask(currentTaskId, formData);
                setTasks(tasks.map((task) => (task._id === currentTaskId ? data : task)));
                setIsEditing(false);
                setCurrentTaskId(null);
            } else {
                const { data } = await createTask(formData);
                setTasks([...tasks, data]);
            }
            setFormData({ title: '', description: '' });
        } catch (error) {
            console.error(error);
        }
    };

    const handleEdit = (task) => {
        setIsEditing(true);
        setCurrentTaskId(task._id);
        setFormData({ title: task.title, description: task.description });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await deleteTask(id);
                setTasks(tasks.filter((task) => task._id !== id));
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleToggleComplete = async (task) => {
        try {
            const updatedTask = { ...task, completed: !task.completed };
            const { data } = await updateTask(task._id, updatedTask);
            setTasks(tasks.map((t) => (t._id === task._id ? data : t)));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <div className="mb-8 p-4 bg-white rounded shadow">
                <h1 className="text-3xl font-bold mb-2">Welcome, {user ? user.name : 'User'}</h1>
                <p className="text-gray-600">Email: {user ? user.email : ''}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">{isEditing ? 'Edit Task' : 'Add Task'}</h2>
                    <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow-md">
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2">Title</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={onChange}
                                className="w-full border p-2 rounded"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={onChange}
                                className="w-full border p-2 rounded"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                        >
                            {isEditing ? 'Update Task' : 'Add Task'}
                        </button>
                        {isEditing && (
                            <button
                                type="button"
                                onClick={() => {
                                    setIsEditing(false);
                                    setFormData({ title: '', description: '' });
                                    setCurrentTaskId(null);
                                }}
                                className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Your Tasks</h2>
                        <input
                            type="text"
                            placeholder="Search by title..."
                            value={searchTerm}
                            onChange={handleSearch}
                            className="border p-2 rounded"
                        />
                    </div>

                    {filteredTasks.length > 0 ? (
                        <ul className="space-y-4">
                            {filteredTasks.map((task) => (
                                <li key={task._id} className={`bg-white p-4 rounded shadow border-l-4 ${task.completed ? 'border-green-500' : 'border-yellow-500'}`}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className={`font-bold text-lg ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.title}</h3>
                                            <p className="text-gray-600">{task.description}</p>
                                            <p className="text-xs text-gray-400 mt-1">{new Date(task.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleToggleComplete(task)}
                                                className={`text-sm px-2 py-1 rounded ${task.completed ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}
                                            >
                                                {task.completed ? 'Undo' : 'Complete'}
                                            </button>
                                            <button
                                                onClick={() => handleEdit(task)}
                                                className="text-blue-500 hover:text-blue-700"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(task._id)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500">No tasks found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
