import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const onLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header className='bg-gray-800 text-white p-4 flex justify-between items-center'>
            <div className='container mx-auto flex justify-between items-center'>
                <div className='text-xl font-bold'>
                    <Link to='/'>TaskApp</Link>
                </div>
                <ul className='flex space-x-4'>
                    {token ? (
                        <>
                            <li>
                                <Link to='/dashboard' className='hover:text-gray-300'>Dashboard</Link>
                            </li>
                            <li>
                                <button
                                    className='bg-red-500 hover:bg-red-600 px-3 py-1 rounded'
                                    onClick={onLogout}
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link to='/login' className='hover:text-gray-300'>Login</Link>
                            </li>
                            <li>
                                <Link to='/register' className='hover:text-gray-300'>Register</Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </header>
    );
};

export default Navbar;
